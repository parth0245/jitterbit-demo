import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable()
export class CommonService {
  limit = 20;
  private LIST_URL = `${environment.apiUrl}/pokemon?limit=${this.limit}&offset=`;
  private SEARCH_ITEM = `${environment.apiUrl}/pokemon/`;
  private POKEMON_SPECIES = `${environment.apiUrl}/pokemon-species/`;

  constructor(private httpClient: HttpClient) {}

  getPokemonListUrl(offset: number = 0) {
    return this.httpClient.get(this.LIST_URL + offset);
  }

  getPokemonDetails(url: string) {
    return this.httpClient.get(url);
  }

  searchPokemon(name: string) {
    return this.httpClient.get(this.SEARCH_ITEM + name);
  }

  getPokemon(name: string) {
    return this.httpClient.get(this.SEARCH_ITEM + name);
  }

  getPokemonSpecies(name: string) {
    return this.httpClient.get(this.POKEMON_SPECIES + name);
  }
}
