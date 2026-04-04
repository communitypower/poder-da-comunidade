import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi';
import { Button } from "@/components/ui/button";
import { Loader2, Wallet, LogOut } from "lucide-react";
import { formatEther } from 'viem';

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });

  if (isConnected) {
    return (
      <div className="flex items-center gap-2">
        <div className="hidden md:flex flex-col items-end mr-2">
          <span className="text-xs font-medium text-muted-foreground">
            {balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} ${balance.symbol}` : '...'}
          </span>
          <span className="text-xs font-bold text-primary">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </span>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => disconnect()}
          className="rounded-full border-primary/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-all"
        >
          <LogOut className="w-4 h-4 md:mr-2" />
          <span className="hidden md:inline">Desconectar</span>
        </Button>
      </div>
    );
  }

  // Filtrar conectores para mostrar apenas um botão principal se houver múltiplos injetados
  const primaryConnector = connectors.find(c => c.id === 'metaMask') || connectors[0];

  return (
    <div className="flex gap-2">
      {primaryConnector && (
        <Button
          onClick={() => connect({ connector: primaryConnector })}
          disabled={isPending}
          className="rounded-full font-display font-semibold shadow-lg shadow-primary/20"
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Wallet className="w-4 h-4 mr-2" />
          )}
          Conectar Carteira
        </Button>
      )}
    </div>
  );
}
