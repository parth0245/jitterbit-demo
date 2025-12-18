import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailsComponent } from './pokemon/details/details.component';
import { ListComponent } from './pokemon/list/list.component';
import { PokemonDetailsResolver } from './Services/pokemon-resolver.service';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'pokemon-list',
    pathMatch: 'full',
  },
  {
    path: 'pokemon-list',
    component: ListComponent,
  },
  {
    path: 'pokemon-detail/:name',
    component: DetailsComponent,
    runGuardsAndResolvers: 'always',
    resolve: {
      data: PokemonDetailsResolver,
    },
  },
  {path: '**', redirectTo: 'pokemon-list', pathMatch: 'full'},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [],
})
export class AppRoutingModule {}
