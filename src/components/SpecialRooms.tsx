import { useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Gem,
  MessageSquareQuote,
  Palette,
  Pencil,
  Plus,
  Sparkles,
  Check,
  X,
} from 'lucide-react';
import {
  ColourEntry,
  InsideJokeEntry,
  RingEntry,
  SongEntry,
} from '../types/memory';

type RoomTab = 'colours' | 'music' | 'annabelle' | 'jokes' | 'rings';

interface SpecialRoomsProps {
  colours: ColourEntry[];
  onUpdateColour: (id: string, updates: Partial<ColourEntry>) => void;
  onAddColour: (entry: Omit<ColourEntry, 'id'>) => void;
  songs: SongEntry[];
  onUpdateSongLink: (id: string, linkUrl: string) => void;
  onAddSong: (song: Omit<SongEntry, 'id'>) => void;
  insideJokes: InsideJokeEntry[];
  rings: RingEntry[];
}

export function SpecialRooms({
  colours,
  onUpdateColour,
  onAddColour,
  songs,
  onUpdateSongLink,
  onAddSong,
  insideJokes,
  rings,
}: SpecialRoomsProps) {
  const [activeTab, setActiveTab] = useState<RoomTab>('colours');

  // Colour Room editing state
  const [activeColourId, setActiveColourId] = useState<string>(colours[0]?.id ?? '');
  const [editingColourId, setEditingColourId] = useState<string | null>(null);
  const [editColourName, setEditColourName] = useState('');
  const [editColourHex, setEditColourHex] = useState('#10B981');
  const [editColourMood, setEditColourMood] = useState('');
  const [editColourWhy, setEditColourWhy] = useState('');
  const [addingColour, setAddingColour] = useState(false);

  // Music Corner link/add state
  const [editingSongId, setEditingSongId] = useState<string | null>(null);
  const [songLinkDraft, setSongLinkDraft] = useState('');
  const [showAddSong, setShowAddSong] = useState(false);
  const [newSongTitle, setNewSongTitle] = useState('');
  const [newSongArtist, setNewSongArtist] = useState('');
  const [newSongBy, setNewSongBy] = useState('Shared between us');
  const [newSongNote, setNewSongNote] = useState('');
  const [newSongUrl, setNewSongUrl] = useState('');

  const selectedColour = colours.find((c) => c.id === activeColourId) ?? colours[0];

  const startEditColour = (c: ColourEntry) => {
    setEditingColourId(c.id);
    setEditColourName(c.name);
    setEditColourHex(c.hex);
    setEditColourMood(c.moodLabel);
    setEditColourWhy(c.whyItMatters);
  };

  const saveEditColour = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingColourId) return;
    onUpdateColour(editingColourId, {
      name: editColourName.trim() || 'Untitled Shade',
      hex: editColourHex,
      moodLabel: editColourMood.trim(),
      whyItMatters: editColourWhy.trim(),
    });
    setEditingColourId(null);
  };

  const handleCreateColour = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editColourName.trim()) return;
    onAddColour({
      name: editColourName.trim(),
      hex: editColourHex,
      moodLabel: editColourMood.trim() || 'Remembered Shade',
      whyItMatters: editColourWhy.trim() || 'A shade remembered from our conversations.',
    });
    setAddingColour(false);
    setEditColourName('');
    setEditColourMood('');
    setEditColourWhy('');
  };

  const handleSaveSongLink = (songId: string) => {
    onUpdateSongLink(songId, songLinkDraft.trim());
    setEditingSongId(null);
    setSongLinkDraft('');
  };

  const handleCreateSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSongTitle.trim()) return;
    onAddSong({
      title: newSongTitle.trim(),
      artist: newSongArtist.trim() || 'Remembered Artist',
      mentionedBy: newSongBy.trim() || 'Shared between us',
      storyNote: newSongNote.trim() || 'Added to Our Music Corner.',
      linkUrl: newSongUrl.trim() || undefined,
    });
    setShowAddSong(false);
    setNewSongTitle('');
    setNewSongArtist('');
    setNewSongNote('');
    setNewSongUrl('');
  };

  const tabs: Array<{ id: RoomTab; label: string; icon: React.ReactNode }> = [
    { id: 'colours', label: 'The Colour Room', icon: <Palette className="h-4 w-4" /> },
    { id: 'music', label: 'Our Music Corner', icon: <Disc3 className="h-4 w-4" /> },
    { id: 'annabelle', label: 'Annabelle Corner', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'jokes', label: 'Inside-Joke Wall', icon: <MessageSquareQuote className="h-4 w-4" /> },
    { id: 'rings', label: 'Ring Collection', icon: <Gem className="h-4 w-4" /> },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-emerald-400">
            Personalised Galleries
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
            Rooms Inside Our Universe
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA6A0]">
            Each space preserves the shades, melodies, dark-curio interests, shared laughter,
            and emerald ring conversations that belong uniquely to you and me.
          </p>
        </div>
      </div>

      {/* Room Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Special personalisation rooms"
        className="mb-10 flex items-center gap-2 overflow-x-auto pb-2"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                isActive
                  ? 'bg-emerald-800/80 text-[#F4F1EA] ring-1 ring-emerald-400/50'
                  : 'bg-[#111513] text-[#9CA6A0] hover:bg-white/5 hover:text-[#F4F1EA]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* A. THE COLOUR ROOM */}
      {activeTab === 'colours' && (
        <div
          className="rounded-2xl border border-white/10 p-6 transition-colors duration-500 sm:p-10"
          style={{
            background: selectedColour
              ? `radial-gradient(circle at top right, ${selectedColour.hex}26 0%, #111513 58%)`
              : '#111513',
          }}
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-medium text-[#F4F1EA]">
                The Colour Room
              </h2>
              <p className="mt-1 text-sm text-[#9CA6A0]">
                Our remembered palette—emerald, black, and grey—each entry editable anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAddingColour(true);
                setEditColourName('');
                setEditColourHex('#10B981');
                setEditColourMood('');
                setEditColourWhy('');
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-4 py-2 text-xs font-medium text-[#F4F1EA] hover:bg-emerald-900/70"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Shade</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {colours.map((colour) => {
              const isSelected = colour.id === selectedColour?.id;
              return (
                <div
                  key={colour.id}
                  onClick={() => setActiveColourId(colour.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveColourId(colour.id);
                    }
                  }}
                  className={`group cursor-pointer rounded-xl border p-5 transition-all ${
                    isSelected
                      ? 'border-emerald-400/60 bg-[#0A0D0B]/90 shadow-lg'
                      : 'border-white/10 bg-[#0A0D0B]/60 hover:border-white/25'
                  }`}
                >
                  <div
                    className="h-28 w-full rounded-lg border border-white/10 transition-transform duration-300 group-hover:scale-[1.01]"
                    style={{ backgroundColor: colour.hex }}
                  />
                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-2xl text-[#F4F1EA]">{colour.name}</h3>
                      <p className="font-mono text-xs uppercase text-[#D4AF37]">
                        {colour.hex}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Edit ${colour.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        startEditColour(colour);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-[#9CA6A0] hover:text-[#F4F1EA]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-emerald-400">{colour.moodLabel}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#C9D0CB]">
                    {colour.whyItMatters}
                  </p>
                </div>
              );
            })}
          </div>

          {(editingColourId || addingColour) && (
            <form
              onSubmit={addingColour ? handleCreateColour : saveEditColour}
              className="mt-8 rounded-xl border border-emerald-500/30 bg-[#0A0D0B] p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-serif text-xl text-[#F4F1EA]">
                  {addingColour ? 'Add New Remembered Colour' : 'Edit Colour Entry'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditingColourId(null);
                    setAddingColour(false);
                  }}
                  className="text-[#9CA6A0] hover:text-[#F4F1EA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs text-[#9CA6A0]">Colour Name</label>
                  <input
                    type="text"
                    required
                    value={editColourName}
                    onChange={(e) => setEditColourName(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#111513] px-3 py-2 text-sm text-[#F4F1EA]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#9CA6A0]">Swatch Hex</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={editColourHex}
                      onChange={(e) => setEditColourHex(e.target.value)}
                      className="h-9 w-12 cursor-pointer rounded border border-white/10 bg-transparent"
                    />
                    <input
                      type="text"
                      value={editColourHex}
                      onChange={(e) => setEditColourHex(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-[#111513] px-3 py-2 font-mono text-sm text-[#F4F1EA]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#9CA6A0]">Mood Label</label>
                  <input
                    type="text"
                    value={editColourMood}
                    onChange={(e) => setEditColourMood(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#111513] px-3 py-2 text-sm text-[#F4F1EA]"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="mb-1 block text-xs text-[#9CA6A0]">Why It Matters</label>
                <textarea
                  rows={3}
                  value={editColourWhy}
                  onChange={(e) => setEditColourWhy(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#111513] p-3 text-sm text-[#F4F1EA]"
                />
              </div>
              <div className="mt-4 flex justify-end gap-3">
                <button
                  type="submit"
                  className="min-h-[40px] rounded-lg bg-emerald-700 px-5 py-2 text-xs font-medium text-[#F4F1EA] hover:bg-emerald-600"
                >
                  Save Colour
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* B. OUR MUSIC CORNER */}
      {activeTab === 'music' && (
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-stretch gap-8 border-b border-white/10 pb-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
                  Shared Soundtrack · No Autoplay
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
                  Our Music Corner
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C9D0CB]">
                  Every song shared across our chats, alongside our guitar and singing
                  conversations. Add Spotify, YouTube, or Apple Music links directly to any
                  track below whenever you want.
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddSong((prev) => !prev)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-4 py-2 text-xs font-medium text-[#F4F1EA] hover:bg-emerald-900/70"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Another Song</span>
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 lg:col-span-5">
              <img
                src="/src/assets/images/chapter_music_vinyl_1797067766571.jpg"
                alt="Acoustic guitar beside vinyl turntable in warm lamplight"
                referrerPolicy="no-referrer"
                className="h-56 w-full object-cover lg:h-full"
              />
            </div>
          </div>

          {showAddSong && (
            <form
              onSubmit={handleCreateSong}
              className="mt-6 rounded-xl border border-emerald-500/30 bg-[#0A0D0B] p-6"
            >
              <h3 className="mb-4 font-serif text-xl text-[#F4F1EA]">Add a Track</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Song title"
                  value={newSongTitle}
                  onChange={(e) => setNewSongTitle(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#111513] px-3 py-2 text-sm text-[#F4F1EA]"
                />
                <input
                  type="text"
                  placeholder="Artist"
                  value={newSongArtist}
                  onChange={(e) => setNewSongArtist(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#111513] px-3 py-2 text-sm text-[#F4F1EA]"
                />
                <input
                  type="text"
                  placeholder="Mentioned by"
                  value={newSongBy}
                  onChange={(e) => setNewSongBy(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#111513] px-3 py-2 text-sm text-[#F4F1EA]"
                />
                <input
                  type="url"
                  placeholder="Optional streaming URL (https://...)"
                  value={newSongUrl}
                  onChange={(e) => setNewSongUrl(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#111513] px-3 py-2 text-sm text-[#F4F1EA]"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Why this song belongs in our conversation..."
                value={newSongNote}
                onChange={(e) => setNewSongNote(e.target.value)}
                className="mt-4 w-full rounded-lg border border-white/10 bg-[#111513] p-3 text-sm text-[#F4F1EA]"
              />
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddSong(false)}
                  className="rounded-lg border border-white/10 px-4 py-2 text-xs text-[#9CA6A0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-700 px-5 py-2 text-xs font-medium text-[#F4F1EA]"
                >
                  Save Track
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 space-y-4">
            {songs.map((song, idx) => {
              const isEditing = editingSongId === song.id;
              return (
                <div
                  key={song.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#0A0D0B]/70 p-5 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA6A0]">
                      <span className="font-mono text-emerald-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{song.artist}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#D4AF37]">{song.mentionedBy}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#F4F1EA]">{song.title}</h3>
                    <p className="max-w-2xl text-sm leading-relaxed text-[#B7C0BA]">
                      {song.storyNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          value={songLinkDraft}
                          onChange={(e) => setSongLinkDraft(e.target.value)}
                          placeholder="https://open.spotify.com/..."
                          className="w-56 rounded-lg border border-emerald-500/40 bg-[#111513] px-3 py-1.5 text-xs text-[#F4F1EA]"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveSongLink(song.id)}
                          aria-label="Save music link"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        {song.linkUrl && (
                          <a
                            href={song.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-emerald-800/70 px-3.5 py-1.5 text-xs font-medium text-[#F4F1EA] hover:bg-emerald-700"
                          >
                            <span>Open Link</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingSongId(song.id);
                            setSongLinkDraft(song.linkUrl || '');
                          }}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-[#9CA6A0] hover:border-white/25 hover:text-[#F4F1EA]"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>{song.linkUrl ? 'Edit Link' : 'Add Music Link'}</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* C. THE ANNABELLE CORNER */}
      {activeTab === 'annabelle' && (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0D0B]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative min-h-[360px] lg:col-span-5">
              <img
                src="/src/assets/images/corner_annabelle_gothic_1797067766043.jpg"
                alt="Moody Victorian curio cabinet illuminated by a quiet candle"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0D0B] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0A0D0B]" />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
              <p className="text-xs tracking-[0.22em] uppercase text-[#9CA6A0]">
                Curio Shelf · Horror & Literature
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-[#F4F1EA]">
                The Annabelle Corner
              </h2>
              <p className="mt-2 font-serif text-lg italic text-emerald-400">
                For the girl whose favourite doll is Annabelle—and who still makes eerie
                stories feel endlessly endearing.
              </p>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#C9D0CB]">
                <p>
                  Most people collect predictable things; you keep an affectionate soft spot
                  for Annabelle and atmospheric horror tales. Instead of hiding that side of
                  you, I wanted to give it its own velvet-lit shelf right inside our little
                  universe—mysterious, quiet, and unmistakably yours.
                </p>
                <p>
                  Right beside your taste for darker mysteries sits the thoughtful stillness of{' '}
                  <span className="font-serif italic text-[#F4F1EA]">White Nights</span>—proof
                  that your world holds both fearless curiosity and deep literary tenderness at
                  the very same time.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#D4AF37]">
                    Favourite Keepsake Lore
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#F4F1EA]">Annabelle</p>
                  <p className="mt-1 text-xs text-[#9CA6A0]">
                    Remembered fondly from our chats—a charming contrast to your sweet Timida
                    side.
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#D4AF37]">
                    Literary Echo
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#F4F1EA]">White Nights</p>
                  <p className="mt-1 text-xs text-[#9CA6A0]">
                    Pale skies, midnight honesty, and stories that stay echoing gently inside
                    the mind.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* D. OUR INSIDE-JOKE WALL */}
      {activeTab === 'jokes' && (
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-10">
          <div className="mb-8 border-b border-white/10 pb-5">
            <h2 className="font-serif text-3xl font-medium text-[#F4F1EA]">
              Our Inside-Joke Wall
            </h2>
            <p className="mt-1 text-sm text-[#9CA6A0]">
              Actual phrases, nicknames, and recurring jokes pulled straight from our story.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {insideJokes.map((joke) => (
              <div
                key={joke.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A0D0B]/80 p-6"
              >
                <div>
                  <span className="text-xs tracking-widest uppercase text-emerald-400">
                    {joke.category}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl italic text-[#F4F1EA]">
                    {joke.phrase}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C9D0CB]">
                    {joke.originNote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* E. THE RING COLLECTION */}
      {activeTab === 'rings' && (
        <div className="rounded-2xl border border-white/10 bg-[#111513] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-stretch gap-8 border-b border-white/10 pb-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
                19 October 2026 & Emerald Visions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
                The Ring Collection
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#C9D0CB]">
                From our first-ring milestone five days after becoming us, to every emerald
                ring conversation and unhurried future daydream since—this gallery holds the
                quiet symbolism behind small circles and thoughtful gestures.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 lg:col-span-6">
              <img
                src="/src/assets/images/chapter_emerald_ring_1797067765422.jpg"
                alt="Faceted emerald ring resting on dark charcoal velvet"
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover lg:h-full"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {rings.map((ring) => (
              <div
                key={ring.id}
                className="rounded-xl border border-emerald-500/20 bg-[#0A0D0B]/80 p-6"
              >
                <p className="font-mono text-xs text-[#D4AF37]">{ring.dateLabel}</p>
                <h3 className="mt-2 font-serif text-2xl text-[#F4F1EA]">{ring.title}</h3>
                <p className="mt-1 text-xs text-emerald-400">{ring.symbolism}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#C9D0CB]">
                  {ring.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
