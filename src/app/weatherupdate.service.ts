import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { weatherstackAccessKey } from '../environments/api-keys';

@Injectable({
  providedIn: 'root'
})
export class WeatherupdateService {
  constructor(private http: HttpClient) { }
  getWeather(location) {

    return this.http.get('http://api.weatherstack.com/current?access_key=' + weatherstackAccessKey + '&query=' + location);



  }
}
