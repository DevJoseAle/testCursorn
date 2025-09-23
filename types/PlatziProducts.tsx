export interface PlatziProductResponse {
    id:          number;
    title:       string;
    slug:        string;
    price:       number;
    description: string;
    category:    Category;
    images:      string[];
    creationAt:  string;
    updatedAt:   string;
}

export interface Category {
    id:         number;
    name:       string;
    slug:       string;
    image:      string;
    creationAt: string;
    updatedAt:  string;
}


export interface SingleProduct {
    id:          number;
    title:       string;
    slug:        string;
    price:       number;
    description: string;
    category:    Category;
    images:      string[];
    creationAt:  Date;
    updatedAt:   Date;
}


