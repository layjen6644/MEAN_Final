import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CensusService } from '../../services/census.service';
import { Census } from '../../models/census';

@Component({
  selector: 'app-add-census',
  templateUrl: './add-census.component.html',
  styleUrls: ['./add-census.component.css']
})
export class AddCensusComponent {
  census: Census = {
    householdSize: 0,
    street: '',
    city: '',
    state: '',
    zipCode: '',
    year: 0,
    censusTaker: ''
  };

  constructor(private censusService: CensusService, private router: Router) { }

  onSubmit(): void {
    this.censusService.addCensus(this.census).subscribe({
      next: () => {
        alert('Census record added successfully');
        this.router.navigate(['/census-list']);
      },
      error: (error) => {
        console.error('Error adding Census Record');
        alert('Unable to add Census Record');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/census-list']);
  }
}
