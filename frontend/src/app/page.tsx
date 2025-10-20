import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect user based on their role
  return redirect('/client');
}
