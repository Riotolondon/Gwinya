# Winterton Walk Food Ordering System

A modern food ordering website for Winterton Walk, a South African food vendor specializing in traditional and modern meals.

## Features

- 🍽️ **Dynamic Menu Management** - Menu items stored in database with real-time updates
- 🛒 **Shopping Cart** - Add, remove, and update quantities
- 📱 **Responsive Design** - Works perfectly on mobile and desktop
- 💳 **Order Management** - Complete order lifecycle with status tracking
- 👥 **Customer Management** - Store customer information for repeat orders
- 🔄 **Real-time Updates** - Live order status updates
- 📊 **Order Tracking** - Track order status from pending to completed

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **State Management**: React Context + Hooks

## Database Integration

This project uses **Supabase** as the backend database. The database includes:

### Tables
- `menu_items` - Food items with categories, prices, and availability
- `customers` - Customer information for repeat orders
- `orders` - Order details with status tracking
- `order_items` - Individual items in each order

### Features
- Real-time subscriptions for live updates
- Row Level Security (RLS) for data protection
- Automatic timestamps and UUID primary keys
- Optimized indexes for performance

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > API to get your project URL and anon key

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set up Database Schema

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `database-setup.sql`
4. Run the script to create tables and sample data

### 5. Start Development Server

```bash
npm run dev
```

## Database Schema

### Menu Items
```sql
CREATE TABLE menu_items (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Orders
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  pickup_time TIME NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  special_requests TEXT,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  order_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## API Functions

### Menu Items
- `getMenuItems()` - Fetch all available menu items
- `getMenuItemsByCategory(category)` - Fetch items by category

### Orders
- `createOrder(orderData)` - Create new order with items
- `getOrder(orderId)` - Fetch order with items
- `updateOrderStatus(orderId, status)` - Update order status

### Customers
- `createOrUpdateCustomer(customerData)` - Create or update customer

### Real-time
- `subscribeToOrders(callback)` - Listen for new orders
- `subscribeToOrderUpdates(orderId, callback)` - Listen for order status changes

## Order Status Flow

1. **pending** - Order created, awaiting confirmation
2. **confirmed** - Order confirmed by staff
3. **ready** - Order ready for pickup
4. **completed** - Order collected by customer
5. **cancelled** - Order cancelled

## Customization

### Adding New Menu Items

1. Go to your Supabase dashboard
2. Navigate to Table Editor > menu_items
3. Insert new items with required fields

### Modifying Categories

Update the `getCategoryEmoji` and `getCategoryDescription` functions in `Menu.tsx` to add new categories.

### Styling

The app uses Tailwind CSS. Modify the classes in components to change the appearance.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Add environment variables in Netlify dashboard

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please contact the development team or create an issue in the repository. 