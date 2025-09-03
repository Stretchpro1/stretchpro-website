import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Login from './Login';
import Signup from './Signup';
import { User } from 'lucide-react';

interface AuthDialogProps {
  onLogin: (user: any) => void;
}

const AuthDialog: React.FC<AuthDialogProps> = ({ onLogin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const handleLogin = (user: any) => {
    onLogin(user);
    setIsOpen(false);
  };

  const handleSignup = (user: any) => {
    onLogin(user);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <User className="h-4 w-4 mr-2" />
          Login
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {isSignup ? (
          <Signup 
            onSignup={handleSignup}
            onToggleLogin={() => setIsSignup(false)}
          />
        ) : (
          <Login 
            onLogin={handleLogin}
            onToggleSignup={() => setIsSignup(true)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;