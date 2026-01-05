import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function StartBuilding() {
  const quotes = [
    { text: "Every moment is a fresh beginning.", author: "T.S. Eliot" },
    { text: "The beginning is the most important part of the work.", author: "Plato" },
    { text: "What we fear doing most is usually what we most need to do.", author: "Ralph Waldo Emerson" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
    { text: "Believe you can and you’re halfway there.", author: "Theodore Roosevelt" },
    { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
    { text: "You don’t have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
    { text: "Act as if what you do makes a difference. It does.", author: "William James" },
    { text: "Begin anywhere.", author: "John Cage" },
    { text: "Make today count.", author: "" },
    { text: "Your future starts now.", author: "" },
    { text: "Start small. Think big.", author: "" },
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
            <h1 className="text-2xl font-bold">Start Building</h1>
            <div className="w-10" />
          </div>
        </div>
      </nav>

      {/* Content */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 gap-6">
            {quotes.map((quote, index) => (
              <Card key={index} className="hover-elevate active-elevate-2 overflow-visible" data-testid={`quote-card-${index}`}>
                <CardContent className="p-8">
                  <blockquote className="text-xl md:text-2xl font-medium italic leading-relaxed">
                    “{quote.text}”
                  </blockquote>
                  {quote.author && (
                    <cite className="block mt-4 text-primary font-semibold not-italic">
                      — {quote.author}
                    </cite>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/dashboard">
              <Button size="lg" className="min-h-12" data-testid="button-continue-to-builder">
                Continue to Dashboard Builder
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
