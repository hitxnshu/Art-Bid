import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock data — in a real app, replace with DB queries
const artists = [
  { id: 1, name: 'Aarav Mehta', country: 'India', style: 'Contemporary', exhibitions: 12, followers: 5400 },
  { id: 2, name: 'Yuki Tanaka', country: 'Japan', style: 'Digital Art', exhibitions: 8, followers: 3100 },
  { id: 3, name: 'Claire Dubois', country: 'France', style: 'Abstract', exhibitions: 15, followers: 7600 },
  { id: 4, name: 'Lucas Pereira', country: 'Brazil', style: 'Realism', exhibitions: 6, followers: 2200 },
  { id: 5, name: 'Sofia Alvarez', country: 'Mexico', style: 'Impressionism', exhibitions: 10, followers: 4300 }
];

const auctions = [
  { id: 'A-100', title: 'Urban Perspective', artist: 'Aarav Mehta', currentBid: 1200, bidCount: 19, date: '2025-11-15' },
  { id: 'A-101', title: 'Digital Bloom', artist: 'Yuki Tanaka', currentBid: 780, bidCount: 12, date: '2025-11-16' },
  { id: 'A-102', title: 'Sea of Thought', artist: 'Claire Dubois', currentBid: 1580, bidCount: 22, date: '2025-11-16' },
  { id: 'A-103', title: 'City Lights', artist: 'Lucas Pereira', currentBid: 640, bidCount: 8, date: '2025-11-17' },
  { id: 'A-104', title: 'Golden Hour', artist: 'Sofia Alvarez', currentBid: 920, bidCount: 11, date: '2025-11-17' }
];

const moderationQueue = [
  { id: 'AQ-1042', reason: 'Copyright concern', item: 'Urban Perspective' },
  { id: 'AQ-1031', reason: 'Inappropriate content', item: 'Kesh Angels' },
  { id: 'AQ-1022', reason: 'Incorrect metadata', item: 'Coastal Sunset' }
];

const users = [
  { id: 'U-001', name: 'GlobalArtHouse' },
  { id: 'U-002', name: 'Collectors Co.' },
  { id: 'U-003', name: 'City Gallery' },
  { id: 'U-004', name: 'ArtLovers Club' }
];

// Helpers
function filterByDateRange(items, from, to) {
  if (!from && !to) return items;
  const fromDate = from ? new Date(from) : null;
  const toDate = to ? new Date(to) : null;
  return items.filter((x) => {
    const d = new Date(x.date);
    const okFrom = fromDate ? d >= fromDate : true;
    const okTo = toDate ? d <= toDate : true;
    return okFrom && okTo;
  });
}

// Routes
app.get('/api/admin/overview', (req, res) => {
  const { from, to } = req.query;
  const recent = filterByDateRange(auctions, from, to);
  const totalBidValue = recent.reduce((acc, x) => acc + x.currentBid, 0);
  const totalBidCount = recent.reduce((acc, x) => acc + x.bidCount, 0);
  const maxBid = recent.reduce((m, x) => Math.max(m, x.currentBid), 0);
  res.json({
    totals: { totalBidValue, totalBidCount, maxBid },
    counts: { artists: artists.length, auctions: auctions.length, users: users.length },
    recentAuctions: recent,
    moderationQueue,
    topBidders: [
      { name: 'GlobalArtHouse', bids: 19, spent: 7200 },
      { name: 'Collectors Co.', bids: 15, spent: 5250 },
      { name: 'City Gallery', bids: 12, spent: 4840 },
      { name: 'ArtLovers Club', bids: 9, spent: 3120 }
    ]
  });
});

app.get('/api/artists', (req, res) => {
  res.json(artists);
});

app.get('/api/auctions', (req, res) => {
  res.json(auctions);
});

app.get('/api/moderation', (req, res) => {
  res.json(moderationQueue);
});

app.post('/api/moderation/:id/approve', (req, res) => {
  const { id } = req.params;
  const idx = moderationQueue.findIndex((m) => m.id === id);
  if (idx !== -1) moderationQueue.splice(idx, 1);
  res.json({ ok: true });
});

app.post('/api/moderation/:id/reject', (req, res) => {
  const { id } = req.params;
  const idx = moderationQueue.findIndex((m) => m.id === id);
  if (idx !== -1) moderationQueue.splice(idx, 1);
  res.json({ ok: true });
});

app.get('/api/reports/export', (req, res) => {
  const rows = auctions.map((a) => `${a.id},${a.title},${a.artist},${a.currentBid},${a.bidCount},${a.date}`);
  const csv = ['id,title,artist,currentBid,bidCount,date', ...rows].join('\n');
  res.header('Content-Type', 'text/csv');
  res.attachment('auctions-report.csv');
  res.send(csv);
});

app.listen(PORT, () => {
  console.log(`Admin backend running at http://localhost:${PORT}`);
});