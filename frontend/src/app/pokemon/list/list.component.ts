import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { CommonService } from '../../Services/common.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'],
})
export class ListComponent implements OnInit {
  list: any = [];
  offset: number = 0;
  totalCount: number = 0;
  searchText = '';
  constructor(private service: CommonService, private router: Router) {}

  ngOnInit(): void {
    this.pokemonList();
  }

  pokemonList() {
    this.service.getPokemonListUrl(this.offset).subscribe((response: any) => {
      let res = response.results;
      this.totalCount = response.count;

      forkJoin(
        res.map((pokemon: any) => this.service.getPokemonDetails(pokemon.url))
      ).subscribe((detailedPokemons: any) => {
        this.list = [...this.list, ...detailedPokemons];
        console.log(this.list);
      });
    });
  }

  loadMore() {
    this.offset += this.service.limit;
    this.pokemonList();
  }

  search() {
    if (this.searchText.trim() === '') {
      this.list = [];
      this.offset = 0;
      this.pokemonList();
    } else {
      this.service.searchPokemon(this.searchText.toLowerCase()).subscribe(
        (response: any) => {
          this.list = [response];
        },
        (error) => {
          this.list = [];
        }
      );
    }
  }

  viewDetails(pokemon: any) {
    this.router.navigate(['/pokemon-detail', pokemon.name]);
  }
}
