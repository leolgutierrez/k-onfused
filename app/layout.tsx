import './globals.css';
import { MuiProviders } from './mui-provider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <MuiProviders>
          {children}
        </MuiProviders>
      </body>
    </html>
  );
}
