import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  signal,
  effect,
  OnDestroy,
  input,
  inject,
  DestroyRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as maplibregl from 'maplibre-gl';
import { GoogleTileService } from '@baexpress/data-access';
import { point, polygon, booleanPointInPolygon } from '@turf/turf';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'lib-shared-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map-libre.component.html',
  styles: [
    `
      .map-container {
        width: 100%;
        height: 500px;
      }
    `,
  ],
})
export class MapLibreComponent implements OnInit, OnDestroy {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef;
  private snackBar = inject(MatSnackBar);
  map: maplibregl.Map | undefined;
  private isMapLoaded = false;
  private googleTileService = inject(GoogleTileService);
  private destroyRef = inject(DestroyRef);
  // Tọa độ mặc định (Ví dụ: Hà Nội)
  center = signal<{ lng: number; lat: number }>({
    lng: 105.8342,
    lat: 21.0278,
  });

  private language ='vi';

  // Input nhận danh sách các điểm để vẽ đường
  points = input<{ lat: number; lng: number }[]>([]);
  gApiKey = 'AIzaSyCPa-bzCa6bGSkRcxWzbknpZum51PgbOuM';
  session = '';

  constructor() {
    // Theo dõi sự thay đổi của points để vẽ lại đường
    effect(() => {
      const currentPoints = this.points();
      if (this.isMapLoaded && this.map) {
        this.drawPolyline(currentPoints);
        this.drawMarkers(currentPoints, 'point-of-line');
      }
    });
  }

  ngOnInit() {
    this.map = new maplibregl.Map({
      container: this.mapContainer.nativeElement,
      // Sử dụng OpenFreeMap - Một nguồn Style miễn phí rất tốt năm 2026
      style: 'https://tiles.openfreemap.org/styles/bright',
      center: [this.center().lng, this.center().lat],
      zoom: 10,
    });

    // Thêm điều khiển điều hướng
    this.map.addControl(new maplibregl.NavigationControl());

    this.map.on('load', () => {
      this.isMapLoaded = true;
      this.map?.setLayoutProperty('water', 'visibility', 'none');
      // Vẽ đường nếu đã có dữ liệu points
      if (this.points().length > 0) {
        const coordinates = this.points().map((point) => [
          point.lng,
          point.lat,
        ]);
        coordinates.push([...coordinates[0]]);
        const warehouse = polygon([coordinates]);
        const vehiclePos = point([105.85399405949065, 21.028902762245956]);
        const isInside = booleanPointInPolygon(vehiclePos, warehouse);

        if (isInside) {
          this.snackBar.open('Xe đã vào bến', 'Đóng', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'bottom',
          });
          this.drawMarkers(
            [
              {
                lat: vehiclePos.geometry.coordinates[1],
                lng: vehiclePos.geometry.coordinates[0],
              },
            ],
            'V'
          );
        }

        this.drawPolyline(this.points());
        this.drawMarkers(this.points(), 'A');
      }
    });

    this.setLanguage();
  }

  private setLanguage() {
    this.map!.on('style.load', () => {
      const style = this.map!.getStyle();
      style.layers.forEach((layer) => {
        // Kiểm tra nếu lớp đó là lớp văn bản (nhãn địa danh)
        if (
          layer.type === 'symbol' &&
          layer.layout &&
          layer.layout['text-field']
        ) {
          this.map!.setLayoutProperty(layer.id, 'text-field', [
            'coalesce',
            ['get', `name:${this.language}`], // Ưu tiên ngôn ngữ đã chọn
            ['get', 'name'], // Nếu không có, quay về tên mặc định
          ]);
        }
      });
    });
  }

  drawPolyline(points: { lat: number; lng: number }[]) {
    if (!this.map) return;

    const sourceId = 'route-source';
    const layerId = 'route-layer';

    // Chuyển đổi format sang [lng, lat] cho GeoJSON
    const coordinates = points.map((p) => [p.lng, p.lat]);

    const geoJsonData = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates: coordinates,
      },
    };

    if (this.map.getSource(sourceId)) {
      // Update data nếu source đã tồn tại
      (this.map.getSource(sourceId) as maplibregl.GeoJSONSource).setData(
        geoJsonData as any
      );
    } else {
      // Thêm source và layer mới
      this.map.addSource(sourceId, {
        type: 'geojson',
        data: geoJsonData as any,
      });

      this.map.addLayer({
        id: layerId,
        type: 'line',
        source: sourceId,
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': '#3b82f6', // Blue color (Tailwind blue-500)
          'line-width': 5,
        },
      });
    }

    // Tự động zoom để hiển thị toàn bộ đường đi
    if (coordinates.length > 0) {
      const bounds = new maplibregl.LngLatBounds();
      coordinates.forEach((coord) => bounds.extend(coord as [number, number]));
      this.map.fitBounds(bounds, {
        padding: 50,
        maxZoom: 15, // Tránh zoom quá gần nếu chỉ có 1-2 điểm gần nhau
      });
    }
  }

  drawMarkers(points: { lat: number; lng: number }[], prefix: string) {
    if (!this.map) return;

    const sourceId = `${prefix}-points-source`;
    const circleLayerId = `${prefix}-points-circle-layer`;
    const textLayerId = `${prefix}-points-text-layer`;

    // Tạo GeoJSON FeatureCollection cho các điểm
    const features = points.map((p, index) => ({
      type: 'Feature',
      properties: {
        index: index + 1, // Label bắt đầu từ 1
      },
      geometry: {
        type: 'Point',
        coordinates: [p.lng, p.lat],
      },
    }));

    const geoJsonData = {
      type: 'FeatureCollection',
      features: features,
    };

    if (this.map.getSource(sourceId)) {
      // Update data nếu source đã tồn tại
      (this.map.getSource(sourceId) as maplibregl.GeoJSONSource).setData(
        geoJsonData as any
      );
    } else {
      // Thêm source
      this.map.addSource(sourceId, {
        type: 'geojson',
        data: geoJsonData as any,
      });

      // Thêm layer hình tròn
      this.map.addLayer({
        id: circleLayerId,
        type: 'circle',
        source: sourceId,
        paint: {
          'circle-radius': 12, // Bán kính hình tròn
          'circle-color': '#ffffff', // Màu nền trắng
          'circle-stroke-width': 2, // Viền
          'circle-stroke-color': '#3b82f6', // Màu viền xanh (trùng màu đường)
        },
      });

      // Thêm layer text (số thứ tự)
      this.map.addLayer({
        id: textLayerId,
        type: 'symbol',
        source: sourceId,
        layout: {
          'text-field': ['concat', `${prefix}`, ['get', 'index']], // Lấy giá trị từ property 'index'
          'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
          'text-size': 12,
          'text-allow-overlap': true, // Cho phép đè lên nhau nếu cần
          'text-ignore-placement': true,
        },
        paint: {
          'text-color': '#3b82f6', // Màu chữ xanh
        },
      });
    }
  }

  ngOnDestroy() {
    this.map?.remove();
  }
}
