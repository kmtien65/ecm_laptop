# User Interface Sitemap Structure

```mermaid
graph TD
    A[🏠 User Interface] --> B[🔐 Authentication]
    A --> C[🛍️ Shopping]
    A --> D[👤 Account]
    A --> E[📱 Others]
    
    B --> B1[Login]
    B --> B2[Register]
    
    C --> C1[🏪 Home/Products]
    C --> C2[📂 Categories]
    C --> C3[🔍 Search]
    C --> C4[🛒 Cart]
    C --> C5[✅ Confirm Order]
    C --> C6[🎉 Order Success]
    
    D --> D1[👤 User Profile]
    D --> D2[💳 Payment]
    D --> D3[📋 Order Guide]
    
    E --> E1[ℹ️ About]
    
    classDef primary fill:#4CAF50,stroke:#333,stroke-width:3px,color:#fff
    classDef auth fill:#FF9800,stroke:#333,stroke-width:2px,color:#fff
    classDef shopping fill:#2196F3,stroke:#333,stroke-width:2px,color:#fff
    classDef account fill:#9C27B0,stroke:#333,stroke-width:2px,color:#fff
    classDef others fill:#607D8B,stroke:#333,stroke-width:2px,color:#fff
    
    class A primary
    class B,B1,B2 auth
    class C,C1,C2,C3,C4,C5,C6 shopping
    class D,D1,D2,D3 account
    class E,E1 others
```

## 📊 Statistics
- **Total Pages**: 13
- **Main Sections**: 4 (Auth, Shopping, Account, Others)
- **Shopping Features**: 6 (Home, Categories, Search, Cart, Confirm, Success)
- **Account Features**: 3 (Profile, Payment, Order Guide)
- **Authentication**: 2 (Login, Register)
