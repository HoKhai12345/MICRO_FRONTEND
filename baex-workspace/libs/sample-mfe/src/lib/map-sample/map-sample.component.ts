import { Component } from '@angular/core';
import { MapLibreComponent } from '@baexpress/ui-kit';

@Component({
  selector: 'lib-map-sample',
  imports: [MapLibreComponent],
  templateUrl: './map-sample.component.html',
  styleUrl: './map-sample.component.css',
})
export class MapSampleComponent {
  // Dữ liệu mẫu: Một hình lục giác quanh khu vực Hồ Gươm
  sampleRoute = [
    { lat: 21.032511, lng: 105.854444 }, // Đỉnh Bắc
    { lat: 21.030511, lng: 105.857908 }, // Đông Bắc
    { lat: 21.026511, lng: 105.857908 }, // Đông Nam
    { lat: 21.024511, lng: 105.854444 }, // Đỉnh Nam
    { lat: 21.026511, lng: 105.850980 }, // Tây Nam
    { lat: 21.030511, lng: 105.850980 }, // Tây Bắc
  ];
}
