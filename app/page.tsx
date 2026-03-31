import { ChatShell } from '@/components/chat-shell';
import { GoogleLogin } from '@/components/google-login';

export default function Home() {
  return (
    <div>
      <div className="absolute right-6 top-6 z-10">
        <GoogleLogin />
      </div>
      <ChatShell />
    </div>
  );
}
