import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { fetchLinks } from "@/lib/sheets";
import { ArrowLeft, Link2, Loader2, ExternalLink } from "lucide-react";

const ImportantLinks = () => {
  const navigate = useNavigate();
  const { data: links, isLoading } = useQuery({ queryKey: ["links"], queryFn: fetchLinks });

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-gradient text-primary-foreground px-4 pt-4 pb-6 rounded-b-2xl">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-lg">Important Links</h1>
        </div>
        <p className="text-primary-foreground/80 text-sm">Official portals & resources</p>
      </div>

      <div className="px-4 py-4">
        {isLoading ? (
          <div className="flex flex-col items-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : links && links.length > 0 ? (
          <div className="space-y-2">
            {links.map((l, i) => (
              <a key={i} href={l.link} target="_blank" rel="noreferrer" className="glass-card rounded-xl p-4 flex items-center gap-3 animate-fade-in block">
                <div className="w-8 h-8 rounded-lg bg-[hsl(340,70%,50%)]/10 flex items-center justify-center shrink-0">
                  <Link2 className="w-4 h-4 text-[hsl(340,70%,50%)]" />
                </div>
                <span className="text-sm font-medium text-foreground flex-1">{l.purpose}</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Link2 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No links available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImportantLinks;
