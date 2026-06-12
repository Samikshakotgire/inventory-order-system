from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional


class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    sku: str
    stock_quantity: int = Field(ge=0, description="Product quantity cannot be negative")

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int

    class Config:
        from_attributes = True


class CustomerBase(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None

class CustomerCreate(CustomerBase):
    pass

class Customer(CustomerBase):
    id: int

    class Config:
        from_attributes = True


class OrderBase(BaseModel):
    customer_id: int
    product_id: int
    quantity: int = Field(gt=0, description="Order quantity must be positive")
    total_amount: float = 0.0

class OrderCreate(OrderBase):
    pass

class Order(OrderBase):
    id: int
    status: str
    created_at: datetime
    customer: Customer
    product: Product

    class Config:
        from_attributes = True
