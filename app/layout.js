import { Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import { dark } from '@clerk/themes'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'YOIEEE - Exclusive Minecraft Membership',
  description: 'Join the YOIEEE community and get access to exclusive Minecraft servers, Discord perks, and more!',
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: '#dc2626',
          colorBackground: '#000000',
          colorText: '#ffffff',
          colorInputBackground: '#111111',
          colorInputText: '#ffffff',
          borderRadius: '0.75rem',
        },
        elements: {
          formButtonPrimary: {
            backgroundColor: '#dc2626',
            '&:hover': {
              backgroundColor: '#b91c1c',
              boxShadow: '0 0 20px rgba(220, 38, 38, 0.4)',
            },
          },
          card: {
            backgroundColor: '#111111',
            border: '1px solid rgba(220, 38, 38, 0.2)',
          },
          headerTitle: {
            color: '#ffffff',
          },
          headerSubtitle: {
            color: '#d1d5db',
          },
          socialButtonsBlockButton: {
            backgroundColor: '#1f1f1f',
            border: '1px solid rgba(220, 38, 38, 0.3)',
            color: '#ffffff',
            '&:hover': {
              backgroundColor: '#dc2626',
              borderColor: '#dc2626',
            },
          },
          formFieldInput: {
            backgroundColor: '#1f1f1f',
            border: '1px solid rgba(220, 38, 38, 0.3)',
            color: '#ffffff',
            '&:focus': {
              borderColor: '#dc2626',
              boxShadow: '0 0 10px rgba(220, 38, 38, 0.3)',
            },
          },
          footerActionLink: {
            color: '#ef4444',
            '&:hover': {
              color: '#f87171',
            },
          },
        },
      }}
    >
      <html lang="en">
        <body className={`${inter.className} bg-black text-white`}>
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              style: {
                background: '#1f1f1f',
                color: '#ffffff',
                border: '1px solid rgba(220, 38, 38, 0.3)',
              },
              success: {
                iconTheme: {
                  primary: '#dc2626',
                  secondary: '#ffffff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#dc2626',
                  secondary: '#ffffff',
                },
              },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  )
}