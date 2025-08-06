# Database Integration Setup Guide

This guide will help you set up the database integration for your Winterton Walk food ordering system.

## Step 1: Create Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Sign up for a free account
3. Create a new project
4. Wait for the project to be ready (usually takes 1-2 minutes)

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** > **API**
2. Copy your **Project URL** (looks like: `https://your-project-id.supabase.co`)
3. Copy your **anon public key** (starts with `eyJ...`)

## Step 3: Set Up Environment Variables

1. Create a `.env` file in your project root
2. Add the following variables:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace the values with your actual Supabase credentials.

## Step 4: Set Up Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the entire contents of `database-setup.sql`
3. Paste it into the SQL editor
4. Click **Run** to execute the script

This will create:
- `menu_items` table with sample data
- `customers` table for customer management
- `orders` table for order tracking
- `order_items` table for order details
- Proper indexes and security policies

## Step 5: Install Dependencies

```bash
npm install
```

## Step 6: Start the Development Server

```bash
npm run dev
```

## Step 7: Test the Integration

1. Open your browser to `http://localhost:5173`
2. Navigate to the **Menu** section
3. You should see menu items loaded from the database
4. Try adding items to cart and placing an order
5. Check the **Admin** section to see orders

## Database Features

### Real-time Updates
The app includes real-time subscriptions for:
- New orders (admin dashboard)
- Order status updates
- Menu item availability changes

### Security
- Row Level Security (RLS) enabled
- Public read access to menu items
- Controlled write access for orders

### Order Status Flow
1. **pending** - Order created
2. **confirmed** - Staff confirms order
3. **ready** - Order ready for pickup
4. **completed** - Customer collected order
5. **cancelled** - Order cancelled

## Admin Dashboard

Access the admin dashboard by clicking **Admin** in the navigation. Features:

- **Orders Tab**: View and manage all orders
- **Menu Tab**: Enable/disable menu items
- **Real-time Updates**: See new orders instantly
- **Status Management**: Update order status with one click

## Troubleshooting

### Common Issues

1. **"Missing Supabase environment variables"**
   - Check your `.env` file exists
   - Verify the variable names are correct
   - Restart your development server

2. **"Error fetching menu items"**
   - Check your Supabase URL and key
   - Verify the database schema was created
   - Check the browser console for detailed errors

3. **Orders not appearing in admin**
   - Check RLS policies in Supabase
   - Verify the orders table was created
   - Check the SQL setup script ran successfully

### Getting Help

1. Check the browser console for error messages
2. Verify your Supabase project is active
3. Check the Supabase dashboard for any issues
4. Review the database logs in Supabase

## Next Steps

Once the basic setup is working:

1. **Customize Menu Items**: Add your own menu items through the Supabase dashboard
2. **Set Up Notifications**: Configure email/SMS notifications for orders
3. **Add Payment Integration**: Integrate with payment providers
4. **Deploy**: Deploy to Vercel, Netlify, or your preferred platform

## Production Deployment

For production deployment:

1. Create a production Supabase project
2. Set up environment variables in your hosting platform
3. Run the database setup script on the production database
4. Update any hardcoded URLs or configurations

## Support

If you encounter issues:

1. Check the [Supabase documentation](https://supabase.com/docs)
2. Review the [React documentation](https://react.dev)
3. Check the browser console for detailed error messages
4. Verify your environment variables are correct 