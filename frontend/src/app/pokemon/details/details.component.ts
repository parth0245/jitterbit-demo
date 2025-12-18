import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonService } from 'src/app/Services/common.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css'],
})
export class DetailsComponent implements OnInit {
  detail: any = null;

  constructor(
    private route: ActivatedRoute,
    private service: CommonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.detail = this.route.snapshot.data['data'];
    console.log('Resolved data:', this.detail);

    if (this.detail == null) {
      this.router.navigate(['/pokemon-list']);
      return
    }

    this.service
      .getPokemonSpecies(this.detail.name)
      .subscribe((species: any) => {
        console.log('Pokemon', species);
        this.detail.varieties = species.varieties;

        this.detail.abilities = this.detail.abilities
          .map((ab: any) => ab.ability.name)
          .join(', ');

        this.detail.versions = species.flavor_text_entries.filter(
          (entry: any) =>
            entry.language.name === 'en' &&
            (entry.version.name === 'red' || entry.version.name === 'blue')
        );

        this.detail.selectedVersions = this.detail.versions[0].version.name;

        this.detail.description = this.detail.versions[0].flavor_text.replace(
          /\n|\f/g,
          ' '
        );
      });
  }

  changeVersion(versionName: string) {
    const selectedVersion = this.detail.versions.find(
      (v: any) => v.version.name === versionName
    );
    if (selectedVersion) {
      this.detail.selectedVersions = versionName;
      this.detail.description = selectedVersion.flavor_text.replace(
        /\n|\f/g,
        ' '
      );
    }
  }
}
