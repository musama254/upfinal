import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Quote } from "lucide-react";

export default function StartBuilding() {
  const quotes = [
    { text: "Every moment is a fresh beginning.", author: "T.S. Eliot", color: "from-purple-500/10 to-blue-500/10" },
    { text: "The beginning is the most important part of the work.", author: "Plato", color: "from-amber-500/10 to-orange-500/10" },
    { text: "What we fear doing most is usually what we most need to do.", author: "Ralph Waldo Emerson", color: "from-rose-500/10 to-pink-500/10" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe", color: "from-emerald-500/10 to-teal-500/10" },
    { text: "Believe you can and you’re halfway there.", author: "Theodore Roosevelt", color: "from-cyan-500/10 to-sky-500/10" },
    { text: "It always seems impossible until it’s done.", author: "Nelson Mandela", color: "from-indigo-500/10 to-violet-500/10" },
    { text: "You don’t have to be great to start, but you have to start to be great.", author: "Zig Ziglar", color: "from-fuchsia-500/10 to-pink-500/10" },
    { text: "Act as if what you do makes a difference. It does.", author: "William James", color: "from-lime-500/10 to-green-500/10" },
    { text: "Begin anywhere.", author: "John Cage", color: "from-slate-500/10 to-gray-500/10" },
    { text: "Make today count.", author: "Inspiration", color: "from-yellow-500/10 to-amber-500/10" },
    { text: "Your future starts now.", author: "Motivation", color: "from-red-500/10 to-rose-500/10" },
    { text: "Start small. Think big.", author: "Vision", color: "from-sky-500/10 to-indigo-500/10" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button size="icon" variant="ghost" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-primary">Start Building</h1>
            <Link href="/">
              <Button variant="ghost" className="text-sm font-medium">Home</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-muted/20">
        <div className="max-w-4xl mx-auto text-center">
          <Link href="/">
            <Button variant="outline" className="mb-8">Back to Home</Button>
          </Link>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 gap-8">
            {quotes.map((quote, index) => (
              <Card key={index} className={`relative overflow-hidden border-none shadow-md hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br ${quote.color}`} data-testid={`quote-card-${index}`}>
                <div className="absolute top-4 right-6 opacity-10">
                  <Quote size={80} className="text-primary" />
                </div>
                <CardContent className="p-10 relative z-10 flex flex-col items-center text-center">
                  <blockquote className="text-3xl md:text-5xl font-black leading-tight tracking-tighter text-foreground/90 uppercase mb-8">
                    “{quote.text}”
                  </blockquote>
                  {quote.author && (
                    <div className="flex items-center gap-4 w-full justify-center">
                      <div className="h-[2px] w-12 bg-primary/40" />
                      <cite className="text-primary font-black not-italic text-xl tracking-[0.2em] uppercase">
                        {quote.author}
                      </cite>
                      <div className="h-[2px] w-12 bg-primary/40" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <Link href="/">
              <Button size="lg" className="min-h-14 px-10 rounded-full text-lg shadow-lg hover:shadow-primary/20 transition-all" data-testid="button-back-to-home">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
