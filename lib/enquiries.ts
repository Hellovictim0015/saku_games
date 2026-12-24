import fs from 'fs/promises';
import path from 'path';

const FILE = path.join(process.cwd(), 'data', 'enquiries.json');
// NOT served publicly: customer PDFs are only downloadable through the admin API.
export const PRIVATE_DIR = path.join(process.cwd(), 'private-uploads');

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  message: string;
  product: string;
  email: string;
  company: string;
  country: string;
  quantity: string;
  file: string; // stored name inside /private-uploads
  fileName: string; // original name
  createdAt: string;
};

export async function readEnquiries(): Promise<Enquiry[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8')) as Enquiry[];
  } catch (e) {
    // only "no file yet" means empty; anything else must not lead to an overwrite
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw e;
  }
}

export async function writeEnquiries(list: Enquiry[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = FILE + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), 'utf8');
  await fs.rename(tmp, FILE);
}
