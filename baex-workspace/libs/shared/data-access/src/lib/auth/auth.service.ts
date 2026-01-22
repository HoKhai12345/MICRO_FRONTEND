import {computed, Injectable, signal} from '@angular/core';
import {ApiService} from '../base/api.service';
import {LoginResponse, UserProfile} from './models/auth.model';
import {Observable, tap} from 'rxjs';
import {environment} from '@baexpress/env';

@Injectable({providedIn: 'root'})
export class AuthService extends ApiService {
    protected override baseUrl = environment.apiWebUrl;
    private userSignal = signal<UserProfile | null>(this.getUserFromStorage());
    isAuthenticated = computed(() => !!this.userSignal());
    currentUser = computed(() => this.userSignal());

    private getUserFromStorage(): UserProfile | null {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                return JSON.parse(userStr);
            } catch (ex) {
                return null;
            }
        }
        return null;
    }

    login(credentials: { username: string; password: string; isForceLogin?: boolean }): Observable<LoginResponse> {
        const url = `${environment.auth.login}`.replace(/([^:]\/)\/+/g, "$1");
        return this.post<LoginResponse>(url, credentials).pipe(
            tap((response) => {
                if (response.state && response.data) {
                    this.setUser(response.data);
                }
            })
        );
    }

    logoutAllDevice(userId: string): Observable<any> {
        const data = {
            driverId: userId,
            companyId: '',
            userId: '',
            centerId: '',
            token: ''
        };
        // Sử dụng URL cơ sở cho API ứng dụng
        return this.post(`${environment.auth.logoutAllDevice}`, data, environment.apiAppUrl);
    }

    private setUser(user: UserProfile) {
        this.userSignal.set(user);
        localStorage.setItem('user', JSON.stringify(user));
        if (user.token) {
            localStorage.setItem('token', user.token);
        }
    }

    logout() {
        this.userSignal.set(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }
}
