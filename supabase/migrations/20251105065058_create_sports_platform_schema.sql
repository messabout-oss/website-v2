/*
  # Multi-Sport Statistics Platform Schema

  ## Overview
  This migration creates the complete database schema for a professional multi-sport statistics and social platform supporting Soccer, Basketball, Football, Baseball, and Track & Field.

  ## New Tables

  ### Core Tables
  - `sports` - Master list of supported sports
  - `seasons` - Season information across all sports
  - `venues` - Stadiums, fields, tracks where events occur

  ### Team & Player Tables
  - `teams` - Teams across all sports
  - `players` - Athletes across all sports
  - `team_rosters` - Junction table linking players to teams

  ### Soccer Tables
  - `soccer_clubs` - Extended club information
  - `soccer_matches` - Match fixtures and results
  - `soccer_match_events` - Goals, cards, substitutions
  - `soccer_player_stats` - Season statistics for players
  - `soccer_league_standings` - Current league table

  ### Basketball Tables
  - `basketball_teams` - Extended team information
  - `basketball_matches` - Game fixtures and results
  - `basketball_player_stats` - Season statistics
  - `basketball_standings` - League standings

  ### Football Tables
  - `football_teams` - Extended team information
  - `football_matches` - Game fixtures and results
  - `football_player_stats` - Season statistics
  - `football_standings` - League standings

  ### Baseball Tables
  - `baseball_teams` - Extended team information
  - `baseball_matches` - Game fixtures and results
  - `baseball_player_stats` - Season statistics
  - `baseball_standings` - League standings

  ### Track & Field Tables
  - `track_events` - Track event types (100m, 400m, etc.)
  - `field_events` - Field event types (long jump, shot put, etc.)
  - `track_results` - Performance results for track events
  - `field_results` - Performance results for field events
  - `meet_events` - Track meets/competitions

  ### Fantasy Tables
  - `fantasy_leagues` - Fantasy league information
  - `fantasy_teams` - User fantasy teams
  - `fantasy_rosters` - Players on fantasy teams
  - `fantasy_matchups` - Weekly head-to-head matchups
  - `fantasy_scores` - Weekly scoring results

  ## Security
  - All tables have RLS enabled
  - Policies restrict data access appropriately
*/

CREATE TABLE IF NOT EXISTS sports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Sports are publicly readable"
  ON sports FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS seasons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sport_id uuid REFERENCES sports(id) NOT NULL,
  name text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  is_active boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE seasons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Seasons are publicly readable"
  ON seasons FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS venues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  city text,
  country text,
  capacity integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE venues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Venues are publicly readable"
  ON venues FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sport_id uuid REFERENCES sports(id) NOT NULL,
  name text NOT NULL,
  short_name text,
  logo_url text,
  primary_color text,
  secondary_color text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Teams are publicly readable"
  ON teams FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sport_id uuid REFERENCES sports(id) NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  photo_url text,
  nationality text,
  date_of_birth date,
  position text,
  squad_number integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE players ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Players are publicly readable"
  ON players FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS team_rosters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) NOT NULL,
  player_id uuid REFERENCES players(id) NOT NULL,
  season_id uuid REFERENCES seasons(id) NOT NULL,
  jersey_number integer,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  UNIQUE(team_id, player_id, season_id)
);

ALTER TABLE team_rosters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Team rosters are publicly readable"
  ON team_rosters FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS soccer_clubs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) UNIQUE NOT NULL,
  stadium_id uuid REFERENCES venues(id),
  coach text,
  founded_year integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE soccer_clubs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Soccer clubs are publicly readable"
  ON soccer_clubs FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS soccer_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  home_team_id uuid REFERENCES teams(id) NOT NULL,
  away_team_id uuid REFERENCES teams(id) NOT NULL,
  venue_id uuid REFERENCES venues(id),
  match_date timestamptz NOT NULL,
  home_score integer DEFAULT 0,
  away_score integer DEFAULT 0,
  status text DEFAULT 'scheduled',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE soccer_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Soccer matches are publicly readable"
  ON soccer_matches FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS soccer_match_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id uuid REFERENCES soccer_matches(id) NOT NULL,
  player_id uuid REFERENCES players(id),
  event_type text NOT NULL,
  minute integer NOT NULL,
  extra_info text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE soccer_match_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Soccer match events are publicly readable"
  ON soccer_match_events FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS soccer_player_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) NOT NULL,
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  appearances integer DEFAULT 0,
  goals integer DEFAULT 0,
  assists integer DEFAULT 0,
  minutes_played integer DEFAULT 0,
  yellow_cards integer DEFAULT 0,
  red_cards integer DEFAULT 0,
  clean_sheets integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(player_id, season_id, team_id)
);

ALTER TABLE soccer_player_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Soccer player stats are publicly readable"
  ON soccer_player_stats FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS soccer_league_standings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  position integer NOT NULL,
  played integer DEFAULT 0,
  wins integer DEFAULT 0,
  draws integer DEFAULT 0,
  losses integer DEFAULT 0,
  goals_for integer DEFAULT 0,
  goals_against integer DEFAULT 0,
  goal_difference integer DEFAULT 0,
  points integer DEFAULT 0,
  form text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(season_id, team_id)
);

ALTER TABLE soccer_league_standings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Soccer league standings are publicly readable"
  ON soccer_league_standings FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS basketball_teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) UNIQUE NOT NULL,
  home_venue_id uuid REFERENCES venues(id),
  coach text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE basketball_teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Basketball teams are publicly readable"
  ON basketball_teams FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS basketball_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  home_team_id uuid REFERENCES teams(id) NOT NULL,
  away_team_id uuid REFERENCES teams(id) NOT NULL,
  venue_id uuid REFERENCES venues(id),
  match_date timestamptz NOT NULL,
  home_score integer DEFAULT 0,
  away_score integer DEFAULT 0,
  status text DEFAULT 'scheduled',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE basketball_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Basketball matches are publicly readable"
  ON basketball_matches FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS basketball_player_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) NOT NULL,
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  games_played integer DEFAULT 0,
  points integer DEFAULT 0,
  rebounds integer DEFAULT 0,
  assists integer DEFAULT 0,
  steals integer DEFAULT 0,
  blocks integer DEFAULT 0,
  field_goal_pct numeric(5,2) DEFAULT 0,
  three_point_pct numeric(5,2) DEFAULT 0,
  free_throw_pct numeric(5,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(player_id, season_id, team_id)
);

ALTER TABLE basketball_player_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Basketball player stats are publicly readable"
  ON basketball_player_stats FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS basketball_standings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  position integer NOT NULL,
  wins integer DEFAULT 0,
  losses integer DEFAULT 0,
  win_pct numeric(5,3) DEFAULT 0,
  points_for integer DEFAULT 0,
  points_against integer DEFAULT 0,
  streak text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(season_id, team_id)
);

ALTER TABLE basketball_standings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Basketball standings are publicly readable"
  ON basketball_standings FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS football_teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) UNIQUE NOT NULL,
  home_venue_id uuid REFERENCES venues(id),
  coach text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE football_teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Football teams are publicly readable"
  ON football_teams FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS football_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  home_team_id uuid REFERENCES teams(id) NOT NULL,
  away_team_id uuid REFERENCES teams(id) NOT NULL,
  venue_id uuid REFERENCES venues(id),
  match_date timestamptz NOT NULL,
  home_score integer DEFAULT 0,
  away_score integer DEFAULT 0,
  status text DEFAULT 'scheduled',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE football_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Football matches are publicly readable"
  ON football_matches FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS football_player_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) NOT NULL,
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  games_played integer DEFAULT 0,
  passing_yards integer DEFAULT 0,
  rushing_yards integer DEFAULT 0,
  receiving_yards integer DEFAULT 0,
  touchdowns integer DEFAULT 0,
  tackles integer DEFAULT 0,
  sacks integer DEFAULT 0,
  interceptions integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(player_id, season_id, team_id)
);

ALTER TABLE football_player_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Football player stats are publicly readable"
  ON football_player_stats FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS football_standings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  position integer NOT NULL,
  wins integer DEFAULT 0,
  losses integer DEFAULT 0,
  ties integer DEFAULT 0,
  win_pct numeric(5,3) DEFAULT 0,
  points_for integer DEFAULT 0,
  points_against integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(season_id, team_id)
);

ALTER TABLE football_standings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Football standings are publicly readable"
  ON football_standings FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS baseball_teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) UNIQUE NOT NULL,
  home_venue_id uuid REFERENCES venues(id),
  manager text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE baseball_teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Baseball teams are publicly readable"
  ON baseball_teams FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS baseball_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  home_team_id uuid REFERENCES teams(id) NOT NULL,
  away_team_id uuid REFERENCES teams(id) NOT NULL,
  venue_id uuid REFERENCES venues(id),
  match_date timestamptz NOT NULL,
  home_score integer DEFAULT 0,
  away_score integer DEFAULT 0,
  status text DEFAULT 'scheduled',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE baseball_matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Baseball matches are publicly readable"
  ON baseball_matches FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS baseball_player_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) NOT NULL,
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  games_played integer DEFAULT 0,
  hits integer DEFAULT 0,
  home_runs integer DEFAULT 0,
  rbis integer DEFAULT 0,
  batting_avg numeric(5,3) DEFAULT 0,
  era numeric(5,2) DEFAULT 0,
  innings_pitched numeric(6,1) DEFAULT 0,
  strikeouts integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(player_id, season_id, team_id)
);

ALTER TABLE baseball_player_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Baseball player stats are publicly readable"
  ON baseball_player_stats FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS baseball_standings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id uuid REFERENCES seasons(id) NOT NULL,
  team_id uuid REFERENCES teams(id) NOT NULL,
  position integer NOT NULL,
  wins integer DEFAULT 0,
  losses integer DEFAULT 0,
  win_pct numeric(5,3) DEFAULT 0,
  games_behind numeric(4,1) DEFAULT 0,
  streak text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(season_id, team_id)
);

ALTER TABLE baseball_standings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Baseball standings are publicly readable"
  ON baseball_standings FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS track_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  distance_meters integer,
  event_type text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE track_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Track events are publicly readable"
  ON track_events FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS field_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  measurement_unit text NOT NULL,
  event_type text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE field_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Field events are publicly readable"
  ON field_events FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS meet_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  venue_id uuid REFERENCES venues(id),
  event_date date NOT NULL,
  season_id uuid REFERENCES seasons(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE meet_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Meet events are publicly readable"
  ON meet_events FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS track_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  meet_id uuid REFERENCES meet_events(id) NOT NULL,
  event_id uuid REFERENCES track_events(id) NOT NULL,
  player_id uuid REFERENCES players(id) NOT NULL,
  time_seconds numeric(8,3) NOT NULL,
  rank integer,
  is_personal_best boolean DEFAULT false,
  is_season_best boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE track_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Track results are publicly readable"
  ON track_results FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS field_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  meet_id uuid REFERENCES meet_events(id) NOT NULL,
  event_id uuid REFERENCES field_events(id) NOT NULL,
  player_id uuid REFERENCES players(id) NOT NULL,
  mark numeric(8,2) NOT NULL,
  rank integer,
  attempts integer DEFAULT 3,
  is_personal_best boolean DEFAULT false,
  is_season_best boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE field_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Field results are publicly readable"
  ON field_results FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS fantasy_leagues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sport_id uuid REFERENCES sports(id) NOT NULL,
  season_id uuid REFERENCES seasons(id) NOT NULL,
  commissioner_name text,
  max_teams integer DEFAULT 10,
  current_week integer DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE fantasy_leagues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Fantasy leagues are publicly readable"
  ON fantasy_leagues FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS fantasy_teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  league_id uuid REFERENCES fantasy_leagues(id) NOT NULL,
  team_name text NOT NULL,
  owner_name text,
  logo_url text,
  total_points integer DEFAULT 0,
  wins integer DEFAULT 0,
  losses integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE fantasy_teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Fantasy teams are publicly readable"
  ON fantasy_teams FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS fantasy_rosters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fantasy_team_id uuid REFERENCES fantasy_teams(id) NOT NULL,
  player_id uuid REFERENCES players(id) NOT NULL,
  is_starter boolean DEFAULT false,
  position_slot text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(fantasy_team_id, player_id)
);

ALTER TABLE fantasy_rosters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Fantasy rosters are publicly readable"
  ON fantasy_rosters FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS fantasy_matchups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  league_id uuid REFERENCES fantasy_leagues(id) NOT NULL,
  week integer NOT NULL,
  team1_id uuid REFERENCES fantasy_teams(id) NOT NULL,
  team2_id uuid REFERENCES fantasy_teams(id) NOT NULL,
  team1_score numeric(8,2) DEFAULT 0,
  team2_score numeric(8,2) DEFAULT 0,
  status text DEFAULT 'scheduled',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE fantasy_matchups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Fantasy matchups are publicly readable"
  ON fantasy_matchups FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE TABLE IF NOT EXISTS fantasy_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fantasy_team_id uuid REFERENCES fantasy_teams(id) NOT NULL,
  player_id uuid REFERENCES players(id) NOT NULL,
  week integer NOT NULL,
  points numeric(8,2) DEFAULT 0,
  projected_points numeric(8,2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE fantasy_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Fantasy scores are publicly readable"
  ON fantasy_scores FOR SELECT
  TO authenticated, anon
  USING (true);