'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LogOut, Settings, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Employee } from '@/lib/types';
import { useAuth, useUser, useCollection } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';
import { signOut } from 'firebase/auth';

export function UserNav() {
  const [isClient, setIsClient] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  const employeeQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    // Assuming the user's email is a unique identifier in the employees collection
    return query(collection(firestore, 'employees'), where('email', '==', user.email));
  }, [firestore, user]);

  const { data: employeeData } = useCollection<Employee>(employeeQuery);
  const employee = employeeData?.[0];

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogout = () => {
    if (auth) {
      signOut(auth);
    }
  };

  if (!isClient || !user) {
    return null; // or a loading skeleton
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
          <Avatar className="h-9 w-9">
             {employee?.avatar && <AvatarImage src={employee.avatar} alt={employee.name} />}
            <AvatarFallback>{employee?.name?.charAt(0) || user.email?.charAt(0)?.toUpperCase()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{employee?.name || 'Anonymous User'}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email || 'No email'}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
