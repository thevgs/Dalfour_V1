#!/bin/bash

echo "🚀 Setting up Dalfore with new Supabase database..."

# Create .env.local file
echo "📝 Creating .env.local file..."
cat > .env.local << EOF
# Supabase Project Configuration
VITE_SUPABASE_URL=https://mrjzzkbfjxjhkavnlrsg.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1yanp6a2JmanhqaGthdm5scnNnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc2MzA0NzIsImV4cCI6MjA3MzIwNjQ3Mn0.nJqtg2w_8dKCG5WcNfeKIQ6N_pXKstZ0U6uTKevoLKs
EOF

echo "✅ .env.local file created successfully!"

echo ""
echo "📋 Next steps:"
echo "1. Go to your Supabase project: https://supabase.com/dashboard/project/mrjzzkbfjxjhkavnlrsg"
echo "2. Navigate to SQL Editor"
echo "3. Copy and paste the contents of 'supabase-schema.sql'"
echo "4. Click 'Run' to create the database schema"
echo "5. Go to Storage and verify the 'product-images' bucket exists"
echo "6. Create an admin user in Authentication > Users"
echo "7. Run: npm run dev"
echo ""
echo "🎉 Your project is ready to use with the new database!"
