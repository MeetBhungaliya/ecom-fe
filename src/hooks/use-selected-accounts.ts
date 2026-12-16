import { useMemo } from 'react';
import type { MarketplaceAccount } from '@/types';
import { useAccounts } from '@/hooks/use-accounts';
import { useMarketplaceStore } from '@/store/marketplace.store';

/**
 * Resolves the IDs persisted by the header selector against the accounts that
 * belong to the current user. Persisted IDs can outlive a deleted account or
 * a signed-out session, so pages must not use them directly.
 */
export function useSelectedAccounts() {
  const { data: accounts, isLoading: accountsLoading } = useAccounts();
  const activeAccountIds = useMarketplaceStore((state) => state.activeAccountIds);

  const selectedAccounts = useMemo(() => {
    const accountsById = new Map(accounts?.map((account) => [account.id.toString(), account]));

    return activeAccountIds.reduce<MarketplaceAccount[]>((selected, accountId) => {
      const account = accountsById.get(accountId);
      if (account && !selected.some((item) => item.id === account.id)) {
        selected.push(account);
      }
      return selected;
    }, []);
  }, [accounts, activeAccountIds]);

  return {
    accounts,
    accountsLoading,
    selectedAccounts,
    selectedAccountIds: selectedAccounts.map((account) => account.id.toString()),
    currentAccount: selectedAccounts[0],
  };
}
