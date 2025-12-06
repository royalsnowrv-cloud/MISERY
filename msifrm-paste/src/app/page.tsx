'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Paste {
  id: string;
  content: string;
  title: string;
  expiresAt: number | null;
  password: string | null;
  createdAt: number;
  views: number;
  syntax: string;
}

export default function Home() {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [expiration, setExpiration] = useState('never');
  const [password, setPassword] = useState('');
  const [syntax, setSyntax] = useState('text');
  const [pastes, setPastes] = useState<Paste[]>([]);
  const [viewPasteId, setViewPasteId] = useState('');
  const [viewPassword, setViewPassword] = useState('');
  const [currentPaste, setCurrentPaste] = useState<Paste | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('pastes');
    if (stored) {
      setPastes(JSON.parse(stored));
    }
  }, []);

  const createPaste = () => {
    if (!content.trim()) return;

    const id = Math.random().toString(36).substring(2, 10);
    let expiresAt: number | null = null;

    if (expiration === '1hour') expiresAt = Date.now() + 3600000;
    if (expiration === '1day') expiresAt = Date.now() + 86400000;
    if (expiration === '1week') expiresAt = Date.now() + 604800000;

    const newPaste: Paste = {
      id,
      content,
      title: title || 'Untitled',
      expiresAt,
      password: password || null,
      createdAt: Date.now(),
      views: 0,
      syntax,
    };

    const updated = [...pastes, newPaste];
    setPastes(updated);
    localStorage.setItem('pastes', JSON.stringify(updated));

    setViewPasteId(id);
    setContent('');
    setTitle('');
    setPassword('');
    setExpiration('never');
    setSyntax('text');
  };

  const viewPaste = () => {
    const paste = pastes.find(p => p.id === viewPasteId);
    if (!paste) {
      alert('Paste not found');
      return;
    }

    if (paste.expiresAt && paste.expiresAt < Date.now()) {
      alert('This paste has expired');
      return;
    }

    if (paste.password && paste.password !== viewPassword) {
      alert('Incorrect password');
      return;
    }

    paste.views++;
    const updated = pastes.map(p => p.id === paste.id ? paste : p);
    setPastes(updated);
    localStorage.setItem('pastes', JSON.stringify(updated));

    setCurrentPaste(paste);
    setViewPassword('');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
      <div className="container mx-auto px-4 py-8">
        {/* ASCII Art Banner */}
        <pre className="text-zinc-400 text-[6px] leading-[7px] mb-4 overflow-x-auto font-mono whitespace-pre">
{`⠀⠀⠀⠀⠀⠀                   ⢀⣴⣿⣿⣿⣿⣿⣿⣷⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣴⣿⣿⣿⡿⣿⣿⣿⣿⣿⣿⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⣿⣿⣿⠇⣿⠟⠻⢿⣿⠿⣧⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠠⡗⠀⠀⠀⠀⠀⣿⣿⡿⢏⣞⠁⠀⠀⢸⣏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⠇⠀⠀⠀⠀⠀⠹⣧⠚⠻⣿⣧⣴⣶⠋⠉⣶⡶⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⢐⢀⡀⠀⠀⠀⠀⠀⠙⠐⣶⡆⠀⢹⣿⣶⣶⡏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⢫⡇⠾⢸⡇⡇⠀⠀⠀⠀⠀⠀⣿⣿⣄⣀⣀⣈⣈⠀⠀⠀⠀⠀⠀⠀⢀⢤⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠻⡜⠇⡇⡸⢰⠇⠀⠀⠀⠀⠀⠀⠀⣉⣛⣛⠻⣿⡿⠇⠀⠀⠀⠀⠀⠀⠀⠶⣍⡑⡀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⡀⠠⠀⠃⠀⠀⠀⠀⠀⠀⠀ ⣐⣒⣚⡙⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⣰⡶⠀⣿⣷⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⣶⢠⣥⢀⣀⠀⠀⠀⢀⠄⠀⣚⠛⠉⢉⡀⠒⠤⡀⠀⠀⠀⠀⠀⠀⠈⠉⢰⣿⠹⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣇⣿⢁⠈⣩⣭⢩⡀⠀⢀⣠⣤⣤⠶⢠⣤⣦⡐⣂⡀⠡⣦⢠⣤⣥⡀⠀⢀⣍⣀⡄⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⣿⡇⣿⡇⡿⢡⠈⠷⣄⡀⠉⠉⠉⠁⠈⠻⣿⠃⠈⠀⢀⠀⡘⢿⣿⠃⠀⠈⠻⣿⡇⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⣿⣿⡟⢰⠇⠈⢧⣀⠈⠉⠛⠛⠛⠛⢋⡀⢻⣧⠀⠀⠉⢀⡹⠌⢻⣧⠀⠀⢸⡎⠁⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⣿⡏⠁⠈⠀⢦⡀⠉⠛⠷⠶⠶⠶⠞⠋⠁⠻⣿⡆⠉⠒⠚⠀⡀⠀⠹⣷⡀⠸⠁⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠁⠀ ⠀⠐⣌⠛⢶⣤⣄⣀⣀⣀⣀⣤⠞⠀⢿⣧⠑⠦⠤⠴⠃⠀⠀⠙⠟⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀ ⠀⠘⢷⣤⣈⠉⠛⠛⠋⠉⣀⣤⠞⢸⣧⠑⢄⡀⠀⢀⠄⠀⠀ ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀ ⠀⠈⠙⠛⠿⠿⠿⠛⠋⠁⠀⠀⠉⠀⠀⠈⠉⠉⠀⠀⠀⠀`}
        </pre>

        <pre className="text-emerald-500 text-xs mb-8 overflow-x-auto font-bold whitespace-pre">
{` ██████   ██████  █████████  █████ ██████████ ███████████   █████ █████
▒▒██████ ██████  ███▒▒▒▒▒███▒▒███ ▒▒███▒▒▒▒▒█▒▒███▒▒▒▒▒███ ▒▒███ ▒▒███
 ▒███▒█████▒███ ▒███    ▒▒▒  ▒███  ▒███  █ ▒  ▒███    ▒███  ▒▒███ ███
 ▒███▒▒███ ▒███ ▒▒█████████  ▒███  ▒██████    ▒██████████    ▒▒█████
 ▒███ ▒▒▒  ▒███  ▒▒▒▒▒▒▒▒███ ▒███  ▒███▒▒█    ▒███▒▒▒▒▒███    ▒▒███
 ▒███      ▒███  ███    ▒███ ▒███  ▒███ ▒   █ ▒███    ▒███     ▒███
 █████     █████▒▒█████████  █████ ██████████ █████   █████    █████
▒▒▒▒▒     ▒▒▒▒▒  ▒▒▒▒▒▒▒▒▒  ▒▒▒▒▒ ▒▒▒▒▒▒▒▒▒▒ ▒▒▒▒▒   ▒▒▒▒▒    ▒▒▒▒▒`}
        </pre>

        <Tabs defaultValue="create" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="create">Create Paste</TabsTrigger>
            <TabsTrigger value="view">View Paste</TabsTrigger>
          </TabsList>

          <TabsContent value="create">
            <Card className="p-6 bg-zinc-900/50 border-zinc-800">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Title</label>
                  <Input
                    placeholder="Paste title (optional)"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="bg-zinc-950 border-zinc-800 text-zinc-100"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Content</label>
                  <Textarea
                    placeholder="Paste your text here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[400px] bg-zinc-950 border-zinc-800 text-zinc-100 font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-zinc-400 mb-2 block">Syntax</label>
                    <Select value={syntax} onValueChange={setSyntax}>
                      <SelectTrigger className="bg-zinc-950 border-zinc-800 text-zinc-100">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="text">Plain Text</SelectItem>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="html">HTML</SelectItem>
                        <SelectItem value="css">CSS</SelectItem>
                        <SelectItem value="json">JSON</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm text-zinc-400 mb-2 block">Expiration</label>
                    <Select value={expiration} onValueChange={setExpiration}>
                      <SelectTrigger className="bg-zinc-950 border-zinc-800 text-zinc-100">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Never</SelectItem>
                        <SelectItem value="1hour">1 Hour</SelectItem>
                        <SelectItem value="1day">1 Day</SelectItem>
                        <SelectItem value="1week">1 Week</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm text-zinc-400 mb-2 block">Password (optional)</label>
                    <Input
                      type="password"
                      placeholder="Protect with password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-zinc-950 border-zinc-800 text-zinc-100"
                    />
                  </div>
                </div>

                <Button
                  onClick={createPaste}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Create Paste
                </Button>

                {viewPasteId && (
                  <div className="mt-4 p-4 bg-zinc-950 rounded border border-zinc-800">
                    <p className="text-sm text-zinc-400 mb-2">Paste created! ID:</p>
                    <div className="flex gap-2">
                      <Input
                        value={viewPasteId}
                        readOnly
                        className="bg-zinc-900 border-zinc-700 text-zinc-100"
                      />
                      <Button
                        onClick={() => copyToClipboard(viewPasteId)}
                        variant="outline"
                        className="border-zinc-700 hover:bg-zinc-800"
                      >
                        Copy
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="view">
            <Card className="p-6 bg-zinc-900/50 border-zinc-800">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Paste ID</label>
                  <Input
                    placeholder="Enter paste ID"
                    value={viewPasteId}
                    onChange={(e) => setViewPasteId(e.target.value)}
                    className="bg-zinc-950 border-zinc-800 text-zinc-100"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Password (if protected)</label>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    value={viewPassword}
                    onChange={(e) => setViewPassword(e.target.value)}
                    className="bg-zinc-950 border-zinc-800 text-zinc-100"
                  />
                </div>

                <Button
                  onClick={viewPaste}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  View Paste
                </Button>

                {currentPaste && (
                  <div className="mt-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <h2 className="text-xl font-bold text-zinc-100">{currentPaste.title}</h2>
                      <Button
                        onClick={() => copyToClipboard(currentPaste.content)}
                        variant="outline"
                        className="border-zinc-700 hover:bg-zinc-800"
                      >
                        Copy Content
                      </Button>
                    </div>

                    <div className="flex gap-4 text-sm text-zinc-500">
                      <span>Syntax: {currentPaste.syntax}</span>
                      <span>Views: {currentPaste.views}</span>
                      <span>Created: {new Date(currentPaste.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="p-4 bg-zinc-950 rounded border border-zinc-800">
                      <pre className="whitespace-pre-wrap font-mono text-sm text-zinc-100">
                        {currentPaste.content}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-8 text-center text-zinc-600 text-sm">
          <p>Secure text sharing • Password protection • Auto-expiration</p>
        </div>
      </div>
    </div>
  );
}
