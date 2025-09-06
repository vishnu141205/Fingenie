import React from 'react';
import CreateAccountDrawer from '@/components/create-acc-drawer';
import { Card, CardContent } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { getDashboardData, getUserAccounts } from '@/actions/dashboard';
import AccountCard from './_components/account-card';
import BudgetProgress  from './_components/budget-progress';
import { getCurrentBudget } from '@/actions/budget';
import { DashboardOverview } from './_components/transaction-overview';
import { de } from 'zod/v4/locales';

async function DashboardPage() {
    const accounts = await getUserAccounts();

    const defaultAccount = accounts?.find((account) => account.isDefault);

  // Get budget for default account
  let budgetData = null;
  if (defaultAccount) {
    budgetData = await getCurrentBudget(defaultAccount.id);
  }

  const transactions = await getDashboardData();
  
  return (
    <div className='space-y-8'>

        {/* Budget Progress */}
        { defaultAccount && (
            <BudgetProgress
            initialBudget={budgetData?.budget}
            currentExpenses={budgetData?.currentExpenses || 0}
            />
        )}

        {/* Dashboard Overview */}
        <DashboardOverview
        accounts={accounts}
        transactions={transactions || []}
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <CreateAccountDrawer>
                <Card className='p-5 mt-5 cursor-pointer hover:shadow-lg transition-shadow'>
                    <CardContent className='flex flex-col items-center justify-center text-muted-foreground'>
                        <Plus className='h-5 w-10 mb-2' />
                        <p className='text-center mt-2 font-semibold'>Create New Account</p>
                    </CardContent>
                </Card>
            </CreateAccountDrawer>

            {accounts.length>0 && accounts.map((account) => {
                return <AccountCard key={account.id} account={account} />;
            })}
        </div>
    </div>
  );
};

export default DashboardPage;