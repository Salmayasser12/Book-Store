import { Injectable } from '@angular/core';
import { IProduct } from '../Models/iproduct';
import { filter } from 'rxjs';
import { ICategory } from '../Models/icategory';

@Injectable({
  providedIn: 'root' // Means service is singleton and available app-wide
})
export class ProductService {

  private products: IProduct[] = [
    {
      ID: 1,
      Name: 'Lila & Magic Seeds',
      Quantity: 10,
      Price: 25,
      Img: 'assests/children1.jpg',
      CategoryID: 1
    },
    {
      ID: 2,
      Name: 'Traveling through Time',
      Quantity: 0,
      Price: 15,
      Img: 'assests/fiction1.jpg',
      CategoryID: 2
    },
    {
      ID: 3,
      Name: 'The Clock Shifter',
      Quantity: 4,
      Price: 25,
      Img: 'assests/fiction2.jpg',
      CategoryID: 2
    },
    {
      ID: 4,
      Name: 'Bed Time Stories for Kids',
      Quantity: 3,
      Price: 45,
      Img: 'assests/children2.jpg',
      CategoryID: 1
    },
    {
      ID: 5,
      Name: 'House Of Star',
      Quantity: 7,
      Price: 15,
      Img: 'assests/fiction3.jpg',
      CategoryID: 2
    },
    {
      ID: 6,
      Name: 'The New Science of everything',
      Quantity: 2,
      Price: 20,
      Img: 'assests/science1.jpg',
      CategoryID: 3
    },
    {
      ID: 7,
      Name: 'The Fox and the Graps',
      Quantity: 2,
      Price: 20,
      Img: 'assests/children3.jpg',
      CategoryID: 1
    },
    {
      ID: 8,
      Name: 'New Scientist',
      Quantity: 2,
      Price: 20,
      Img: 'assests/science2.jpg',
      CategoryID: 3
    },
    {
      ID: 9,
      Name: 'Single-Cell Genomics',
      Quantity: 2,
      Price: 20,
      Img: 'assests/science3.jpg',
      CategoryID: 3
    }
  ]

  private categories: ICategory[] = [
    {
      ID: 1,
      Name: "Children"
    },
    {
      ID: 2,
      Name: "Fiction"
    },
    {
      ID: 3,
      Name: "Science"
    }
  ];

  getProductsByCatID(catID: number): IProduct[] {
    return this.products.filter(p => p.CategoryID == catID);
  }

  getProductByID(prodID: number): IProduct | undefined {
    return this.products.find(p => p.ID == prodID);
  }

  GetAllProducts(): IProduct[] {
    return this.products;
  }

  GetCategories(): ICategory[] {
    return this.categories;
  }

  GetCategoryName(catID: number): string {
    const cat = this.categories.find(c => c.ID === catID);
    return cat ? cat.Name : '';
  }

}
