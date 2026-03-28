import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { fetchDates } from "@/lib/sheets";
import { ArrowLeft, Calendar, Loader2 } from "lucide-react";

const ImportantDates = () => {
  const navigate = useNavigate();
  const { data: dates, isLoading } = useQuery({ queryKey: ["dates"], queryFn: fetchDates });

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-gradient text-primary-foreground px-4 pt-4 pb-6 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-lg">Important Dates</h1>
        </div>
        <p className="text-primary-foreground/80 text-sm">Admission deadlines & schedule</p>
      </div>

      <div className="px-4 py-4">
        {isLoading ? (
          <div className="flex flex-col items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
          </div>
        ) : dates && dates.length > 0 ? (
          <div className="space-y-2">
            {dates.map((d, i) => (
              <div key={i} className="glass-card rounded-xl p-4 flex items-start gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-lg bg-[hsl(280,70%,50%)]/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-[hsl(280,70%,50%)]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{d.activity}</p>
                  <p className="text-xs text-primary font-medium mt-0.5">{d.date}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No dates available yet.</p>
            <p className="text-xs text-muted-foreground mt-1">Dates will appear once added to the sheet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImportantDates;
