import { redirect } from 'next/navigation';
import { DEFAULT_MARKET } from '@repo/constants';

export default function Home() {
  redirect(`/${DEFAULT_MARKET}`);
}
