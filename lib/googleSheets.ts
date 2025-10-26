import { google } from 'googleapis'

export async function getGoogleSheetsService() {
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!serviceAccountEmail || !privateKey) {
    throw new Error('Google credentials not configured')
  }

  const auth = new google.auth.JWT({
    email: serviceAccountEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
  })

  const sheets = google.sheets({ version: 'v4', auth })
  return sheets
}

interface GroupData {
  groupId: string
  name: string
  country: string
}

export async function clearAndUpdateSheet(groups: GroupData[]) {
  const sheets = await getGoogleSheetsService()
  const spreadsheetId = process.env.GOOGLE_SHEET_ID

  if (!spreadsheetId) {
    throw new Error('Google Sheet ID not configured')
  }

  // Clear existing data
  await sheets.spreadsheets.values.clear({
    spreadsheetId,
    range: 'A:C',
  })

  // Prepare data with header row
  const values = [['group_id', 'name', 'country']] // Header row
  
  // Add groups data
  if (groups.length > 0) {
    values.push(...groups.map(group => [group.groupId, group.name, group.country]))
  }

  // Update with header and data
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: 'A1',
    valueInputOption: 'RAW',
    requestBody: {
      values: values,
    },
  })
}
