import { OrderModel } from "./orders-model";

export class UserModel{
  id: number=-1;
  email:string=""
  firstName:string=""
  lastName:string=""
  address:string='';
  phoneNumber:string='';
  isAdmin?:boolean=false
  orders: OrderModel[]=[];
}