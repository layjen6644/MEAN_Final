import { Component, OnInit } from '@angular/core';
import { CensusService } from '../../services/census.service';
import { Census } from '../../models/census';
import { Router } from '@angular/router';

@Component({
  selector: 'app-census-list',
  templateUrl: './census-list.component.html',
  styleUrls: ['./census-list.component.css']
})
export class CensusListComponent implements OnInit {

  censusRecords: Census[] = [];

  constructor(private censusService: CensusService, private router: Router) { }

  ngOnInit(): void {
    this.getCensus();
  }

  getCensus(): void {
    this.censusService.getCensus().subscribe({
      next: (data) => {
        this.censusRecords = data;
      },
      error: (error) => {
        console.error('Error fetching census records:', error);
      }
    });
  }

  addCensus(): void {
    this.router.navigate(['/add-census']);
  }

  editCensus(id: string): void {
    this.router.navigate(['/edit-census', id]);
  }

  deleteCensus(id: string): void {
    if (confirm('Are you sure you want to delete this record?')) {
      this.censusService.deleteCensus(id).subscribe({
        next: () => {
          this.getCensus();
        },
        error: (error) => {
          console.error('Error deleting census record:', error);
        }
      });
    }
  }
}
