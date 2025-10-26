# Google Sheets Group Manager

A Next.js full-stack web application that manages group data and synchronizes it with Google Sheets using the Google Sheets API.

## Features

- **Group Management**: Create, view, and delete groups with names and unique IDs
- **Google Sheets Integration**: Send selected group IDs to Google Sheets
- **SQLite Database**: Store groups locally using Prisma ORM
- **Modern UI**: Built with TailwindCSS for responsive design
- **Service Account Authentication**: Secure Google Sheets API access

## Tech Stack

- **Frontend**: Next.js 14+ with App Router, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Authentication**: Google Service Account
- **Validation**: Zod schema validation

## Prerequisites

1. **Node.js** 18+ installed
2. **Google Cloud Project** with Sheets API enabled
3. **Service Account** with appropriate permissions
4. **Google Sheet** to sync data with

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd manage-n8n-momn
npm install
```

### 2. Google Cloud Setup

1. **Create a Google Cloud Project**:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select an existing one

2. **Enable Google Sheets API**:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Sheets API" and enable it

3. **Create Service Account**:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Give it a name (e.g., "sheets-manager")
   - Skip optional steps and click "Done"

4. **Generate Private Key**:
   - Click on the created service account
   - Go to "Keys" tab
   - Click "Add Key" > "Create New Key"
   - Choose JSON format and download the file

5. **Share Google Sheet**:
   - Create or open your Google Sheet
   - Share it with the service account email (found in the JSON file)
   - Give "Editor" permissions
   - Copy the Sheet ID from the URL

### 3. Environment Configuration

Create a `.env` file in the project root and add your Google credentials:

```env
# Database
DATABASE_URL="file:./dev.db"

# Google Sheets API
GOOGLE_SERVICE_ACCOUNT_EMAIL="your-service-account@your-project.iam.gserviceaccount.com"
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----"
GOOGLE_SHEET_ID="your-google-sheet-id"
```

**Important**: 
- Replace the values with your actual credentials from the JSON file
- Keep the `\\n` in the private key string as literal text
- The Sheet ID is the long string in your Google Sheet URL

### 4. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Create and migrate database
npx prisma db push
```

### 5. Run the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

The application will be available at `http://localhost:3000`

## Usage

### Managing Groups

1. **Navigate to Groups**: Click "Manage Groups" on the home page or go to `/groups`
2. **Add Group**: Fill in the name and unique group ID, then click "Add Group"
3. **View Groups**: All groups are displayed in a table with creation dates
4. **Delete Group**: Click "Delete" next to any group to remove it

### Syncing to Google Sheets

1. **Navigate to Select**: Click "Send to Sheets" or go to `/select`
2. **Select Groups**: Check the boxes next to groups you want to sync
3. **Send to Sheets**: Click "Send to Google Sheets" button
4. **Verify**: Check your Google Sheet - group IDs should appear in column A

## API Endpoints

### Groups API (`/api/groups`)

- **GET**: Fetch all groups
- **POST**: Create a new group
  ```json
  {
    "name": "Group Name",
    "groupId": "unique-id"
  }
  ```
- **DELETE**: Delete a group by ID
  ```
  DELETE /api/groups?id=1
  ```

### Update Sheet API (`/api/update-sheet`)

- **POST**: Send group IDs to Google Sheets
  ```json
  {
    "groupIds": ["id1", "id2", "id3"]
  }
  ```

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── groups/route.ts          # Groups CRUD API
│   │   └── update-sheet/route.ts    # Google Sheets sync API
│   ├── groups/page.tsx              # Group management page
│   ├── select/page.tsx              # Group selection page
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Home page
├── components/
│   ├── AddGroupForm.tsx             # Add group form component
│   ├── GroupList.tsx                # Groups table component
│   └── GroupSelector.tsx            # Multi-select component
├── lib/
│   ├── prisma.ts                    # Database client
│   └── googleSheets.ts              # Google Sheets integration
├── prisma/
│   └── schema.prisma                # Database schema
├── .env                             # Environment variables
└── package.json
```

## Database Schema

```prisma
model Group {
  id        Int      @id @default(autoincrement())
  name      String
  groupId   String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Troubleshooting

### Common Issues

1. **"Google credentials not configured"**:
   - Check your `.env` file has all required variables
   - Ensure the private key includes the full key with headers

2. **"Failed to update sheet"**:
   - Verify the service account has access to the sheet
   - Check the Sheet ID is correct
   - Ensure Google Sheets API is enabled

3. **"Group ID already exists"**:
   - Group IDs must be unique
   - Use a different ID or delete the existing group

4. **Database issues**:
   - Run `npx prisma db push` to sync the schema
   - Delete `dev.db` and run the command again for a fresh start

### Verification Steps

1. **Test Database**: 
   ```bash
   npx prisma studio
   ```

2. **Check API**: Visit `http://localhost:3000/api/groups` in your browser

3. **Verify Google Sheets**: Create a test group and send it to sheets

## Security Notes

- Keep your `.env` file secure and never commit it to version control
- The service account should have minimal required permissions
- Consider using environment-specific service accounts for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
