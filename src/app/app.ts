import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  age!: number;
  income!: number;
  creditscore!: number;
  result = '';

  constructor(private http: HttpClient) {}

  submit() {
    this.http.post<any>(
      'https://ml-backend-kr90.onrender.com/predict',
      {
        age: this.age,
        income: this.income,
        creditscore: this.creditscore
      }
    ).subscribe({
      next: (res) => this.result = res.result,
      error: (err) => console.error('API error:', err)
    });
  }
}
