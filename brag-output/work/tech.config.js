window.CFG = {
 "name": "Drawify",
 "accent": "#6965DB",
 "accent2": "#E88E3C",
 "arch": {
  "cols": [
   [
    {
     "t": "Next.js client",
     "s": "Canvas renderer"
    }
   ],
   [
    {
     "t": "HTTP API",
     "s": "Express · auth, rooms"
    },
    {
     "t": "WebSocket server",
     "s": "ws · JWT per socket"
    }
   ],
   [
    {
     "t": "Write-behind queue",
     "s": "persist after broadcast"
    },
    {
     "t": "Room fan-out",
     "s": "strokes to every peer"
    }
   ],
   [
    {
     "t": "Prisma",
     "s": "shared @repo/database"
    },
    {
     "t": "PostgreSQL",
     "s": "rooms · shapes"
    }
   ]
  ],
  "edges": [
   [
    "Next.js client",
    "HTTP API"
   ],
   [
    "Next.js client",
    "WebSocket server"
   ],
   [
    "WebSocket server",
    "Room fan-out"
   ],
   [
    "WebSocket server",
    "Write-behind queue"
   ],
   [
    "HTTP API",
    "Prisma"
   ],
   [
    "Write-behind queue",
    "Prisma"
   ],
   [
    "Prisma",
    "PostgreSQL"
   ]
  ]
 },
 "decisions": [
  {
   "t": "Split real-time from REST",
   "b": "A dedicated WebSocket server only fans out strokes; the Express API owns auth and rooms. Each scales on its own."
  },
  {
   "t": "Broadcast first, persist after",
   "b": "Strokes reach every peer instantly; a background queue writes them to Postgres, so nobody waits on the database."
  },
  {
   "t": "Monorepo with shared packages",
   "b": "Turborepo apps share one Prisma client, types and configs. Change the schema once, everything follows."
  }
 ],
 "stack": [
  "Turborepo",
  "Next.js",
  "TypeScript",
  "Express",
  "WebSockets (ws)",
  "JWT",
  "Prisma",
  "PostgreSQL",
  "Docker",
  "AWS EC2"
 ],
 "metrics": [],
 "skills": [
  "Real-time systems",
  "WebSockets",
  "Monorepo architecture",
  "Cloud deployment"
 ],
 "person": {
  "name": "Monish Puttu",
  "role": "Software engineer · full-stack, AI & ML systems",
  "links": [
   "github.com/monishputtu",
   "monishputtu.com"
  ],
  "status": "Open to opportunities"
 }
};
