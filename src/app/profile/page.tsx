import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Medal, Wand2 } from 'lucide-react';
import { RecommendationTool } from '@/components/recommendation-tool';

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="flex flex-col items-center text-center mb-12">
        <Avatar className="w-24 h-24 mb-4 border-4 border-primary">
          <AvatarImage src="https://placehold.co/100x100.png" alt="User Name" data-ai-hint="person portrait" />
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <h1 className="font-headline text-4xl font-bold">Jane Doe</h1>
        <p className="text-lg text-muted-foreground">jane.doe@example.com</p>
      </div>

      <div className="grid gap-8 md:grid-cols-1">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
              <Medal className="w-8 h-8 text-primary" />
              <div>
                <CardTitle className="font-headline">Loyalty Program</CardTitle>
                <CardDescription>Your rewards at a glance</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-6 bg-secondary/50 rounded-lg">
              <div>
                <p className="text-sm text-muted-foreground">Accumulated Points</p>
                <p className="text-4xl font-bold text-primary">4,200</p>
              </div>
              <Button>View My Points</Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
           <CardHeader className="flex flex-row items-center gap-4">
              <Wand2 className="w-8 h-8 text-accent" />
              <div>
                <CardTitle className="font-headline">AI Drink Suggestion</CardTitle>
                <CardDescription>Let us recommend something new for you to try!</CardDescription>
              </div>
          </CardHeader>
          <CardContent>
            <RecommendationTool />
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
