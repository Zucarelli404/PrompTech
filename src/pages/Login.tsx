import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
// import { useEffect } from 'react'; // Removido
// import { useNavigate } from 'react-router-dom'; // Removido

export default function Login() {
  // const navigate = useNavigate(); // Removido

  // useEffect(() => { // Removido o useEffect
  //   const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
  //     if (session) {
  //       navigate('/'); // Redireciona para o dashboard após o login
  //     }
  //   });

  //   return () => {
  //     authListener.subscription.unsubscribe(); // Acessando .subscription antes de .unsubscribe
  //   };
  // }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md rounded-lg border bg-card p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-foreground">Bem-vindo ao PropTech</h1>
        <Auth
          supabaseClient={supabase}
          providers={[]} // Remova ou adicione provedores como 'google', 'github'
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: 'hsl(var(--primary))',
                  brandAccent: 'hsl(var(--primary-dark))',
                  inputBackground: 'hsl(var(--input))',
                  inputBorder: 'hsl(var(--border))',
                  inputBorderHover: 'hsl(var(--ring))',
                  inputBorderFocus: 'hsl(var(--ring))',
                  inputText: 'hsl(var(--foreground))',
                  defaultButtonBackground: 'hsl(var(--primary))',
                  defaultButtonBackgroundHover: 'hsl(var(--primary-dark))',
                  defaultButtonBorder: 'hsl(var(--primary))',
                  defaultButtonText: 'hsl(var(--primary-foreground))',
                  dividerBackground: 'hsl(var(--border))',
                  anchorTextColor: 'hsl(var(--primary))',
                  anchorTextHoverColor: 'hsl(var(--primary-dark))',
                },
              },
            },
          }}
          redirectTo={window.location.origin}
        />
      </div>
    </div>
  );
}