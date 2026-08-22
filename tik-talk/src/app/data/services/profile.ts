import { HttpClient } from '@angular/common/http';
import {inject, Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class Profile {
    http : HttpClient = inject(HttpClient);

    baseApiUrl = "http://localhost:4200/";

    getTetsAccounts()
    {
        return this.http.get<Profile[]>(`${this.baseApiUrl}`);
    }
}
