export class ProductModel{
    id!: number;
    name: string='';
    description: string='';
    price: number=0;
    categoryName: string='';
    categoryId: number=0;
    imageUrl: string='';
    isAvailable: boolean=true;
}