import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface VotoItem {
  id: number;
  opcaoNome: string;
  totalVotos: number;
}

export default function Home() {
  const [votos, setVotos] = useState<VotoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [votingFor, setVotingFor] = useState<string | null>(null);

  // Load votos query
  const { data: votosData, isLoading: isLoadingVotos, refetch } = trpc.votos.list.useQuery();
  
  // Initialize mutation
  const initializeMutation = trpc.votos.initialize.useMutation();
  
  // Vote mutation
  const voteMutation = trpc.votos.vote.useMutation();

  // Initialize votos on component mount
  useEffect(() => {
    const initializeAndLoad = async () => {
      try {
        // Initialize votos (creates default options if they don't exist)
        await initializeMutation.mutateAsync();
        
        // Refetch votos after initialization
        await refetch();
      } catch (error) {
        console.error("Erro ao carregar enquete:", error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAndLoad();
  }, []);

  // Update local state when votosData changes
  useEffect(() => {
    if (votosData) {
      setVotos(votosData);
    }
  }, [votosData]);

  const handleVote = async (opcaoNome: string) => {
    setVotingFor(opcaoNome);
    try {
      const result = await voteMutation.mutateAsync({ opcaoNome });
      
      // Update the local state with the new vote count
      setVotos(prevVotos =>
        prevVotos.map(v =>
          v.opcaoNome === opcaoNome
            ? { ...v, totalVotos: result.totalVotos }
            : v
        )
      );
    } catch (error) {
      console.error("Erro ao votar:", error);
    } finally {
      setVotingFor(null);
    }
  };

  const totalVotos = votos.reduce((sum, v) => sum + v.totalVotos, 0);

  if (isLoading || isLoadingVotos) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin w-12 h-12 text-blue-600" />
          <p className="text-lg text-gray-700">Carregando enquete...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Qual é sua linguagem de programação favorita?
          </h1>
          <p className="text-lg text-gray-600">
            {totalVotos} {totalVotos === 1 ? "voto" : "votos"} até agora
          </p>
        </div>

        {/* Voting Options */}
        <div className="space-y-4 mb-8">
          {votos.map(voto => {
            const percentage = totalVotos > 0 ? (voto.totalVotos / totalVotos) * 100 : 0;
            
            return (
              <Card key={voto.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 p-4">
                    {/* Vote Button */}
                    <Button
                      onClick={() => handleVote(voto.opcaoNome)}
                      disabled={votingFor !== null}
                      className="flex-shrink-0 min-w-[120px] bg-green-500 hover:bg-green-600 text-white font-semibold"
                    >
                      {votingFor === voto.opcaoNome ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Votando...
                        </>
                      ) : (
                        "Votar"
                      )}
                    </Button>

                    {/* Option Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {voto.opcaoNome}
                        </h3>
                        <span className="text-sm font-medium text-gray-600">
                          {voto.totalVotos} votos ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Results Summary */}
        <Card className="bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-xl">Resumo dos Resultados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {votos.map(voto => {
                const percentage = totalVotos > 0 ? (voto.totalVotos / totalVotos) * 100 : 0;
                return (
                  <div key={voto.id} className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">{voto.opcaoNome}</span>
                    <span className="text-sm text-gray-600">
                      {voto.totalVotos} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
