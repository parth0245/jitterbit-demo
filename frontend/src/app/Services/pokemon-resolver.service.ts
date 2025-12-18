import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { catchError, Observable, of } from 'rxjs';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root',
})
export class PokemonDetailsResolver implements Resolve<any> {
  constructor(private service: CommonService) {}

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const name: any = route.paramMap.get('name');
    return this.service.searchPokemon(name).pipe(
      catchError((error) => {
        console.error('Resolver Error:', error);
        return of(null);
      })
    );
  }
}
