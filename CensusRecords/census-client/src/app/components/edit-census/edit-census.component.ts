
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CensusService } from '../../services/census.service';
import { Census } from '../../models/census';

@Component({
  selector: 'app-edit-census',
  templateUrl: './edit-census.component.html',
  styleUrls: ['./edit-census.component.css']
})
export class EditCensusComponent implements OnInit {

  census: Census = {
    householdSize: 0,
    street: '',
    city: '',
    state: '',
    zipCode: '',
    year: 0,
    censusTaker: ''
  };

  censusId: string = '';

  constructor(
    private censusService: CensusService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.censusId = this.route.snapshot.paramMap.get('id') || '';

    this.censusService.getCensus().subscribe({
      next: (records) => {

        const selectedRecord = records.find(
          record => record._id === this.censusId
        );

        if (selectedRecord) {
          this.census = selectedRecord;
        } else {
          alert('Census record not found');
          this.router.navigate(['/census-list']);
        }
      },
      error: (error) => {
        console.error('Error loading Census record:', error);
        alert('Unable to load Census record');
      }
    });
  }

  onSubmit(): void {

    this.censusService.updateCensus(this.censusId, this.census).subscribe({
      next: () => {
        alert('Census record updated successfully');
        this.router.navigate(['/census-list']);
      },
      error: (error) => {
        console.error('Error updating Census record:', error);
        alert('Unable to update Census record');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/census-list']);
  }
}