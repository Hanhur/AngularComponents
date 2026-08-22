import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProfileCard } from './common-ui/profile-card/profile-card';
import { Profile } from './data/services/profile';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, ProfileCard],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})

export class App {
    protected readonly title = signal('tik-talk');
    profileService = inject(Profile);
    profiles : Profile[] = [];

    constructor() 
    {
        this.profileService.getTetsAccounts().subscribe(val => {
            this.profiles = val;
        });
    }
}
