/* =====================================================
   مساعد API - دوال للتواصل مع قاعدة البيانات
   ===================================================== */

const API = {
    /**
     * تسجيل الدخول
     */
    login: async (username, password) => {
        try {
            const response = await fetch('api/login.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            return await response.json();
        } catch (error) {
            return { success: false, error: error.message };
        }
    },

    /**
     * الأندية
     */
    clubs: {
        list: async () => {
            const response = await fetch('api/clubs.php?action=list');
            return await response.json();
        },
        
        add: async (name, logo_url = '') => {
            const response = await fetch('api/clubs.php?action=add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, logo_url })
            });
            return await response.json();
        },
        
        update: async (id, name, logo_url = '') => {
            const response = await fetch('api/clubs.php?action=update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, name, logo_url })
            });
            return await response.json();
        },
        
        delete: async (id) => {
            const response = await fetch('api/clubs.php?action=delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            return await response.json();
        },
        
        search: async (query) => {
            const response = await fetch(`api/clubs.php?action=search&q=${encodeURIComponent(query)}`);
            return await response.json();
        },
        
        getDetails: async (club_id, sport) => {
            const response = await fetch(`api/clubs.php?action=get_details&club_id=${club_id}&sport=${sport}`);
            return await response.json();
        },
        
        saveDetails: async (club_id, sport, stadium_name, coach_name, league_level) => {
            const response = await fetch('api/clubs.php?action=save_details', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ club_id, sport, stadium_name, coach_name, league_level })
            });
            return await response.json();
        }
    },

    /**
     * المباريات
     */
    matches: {
        weekMatches: async (sport = 'football') => {
            const response = await fetch(`api/matches.php?action=week_matches&sport=${sport}`);
            return await response.json();
        },
        
        results: async (sport = 'football') => {
            const response = await fetch(`api/matches.php?action=results&sport=${sport}`);
            return await response.json();
        },
        
        add: async (sport, home_team_id, away_team_id, match_date, match_time, stadium_id, created_by) => {
            const response = await fetch('api/matches.php?action=add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sport, home_team_id, away_team_id, match_date, match_time, stadium_id, created_by })
            });
            return await response.json();
        },
        
        updateResult: async (id, home_team_score, away_team_score) => {
            const response = await fetch('api/matches.php?action=update_result', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, home_team_score, away_team_score })
            });
            return await response.json();
        },
        
        delete: async (id) => {
            const response = await fetch('api/matches.php?action=delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            return await response.json();
        }
    },

    /**
     * الترتيب والنقاط
     */
    standings: {
        ranking: async (sport = 'football') => {
            const response = await fetch(`api/standings.php?action=ranking&sport=${sport}`);
            return await response.json();
        },
        
        clubStats: async (club_id, sport = 'football') => {
            const response = await fetch(`api/standings.php?action=club_stats&club_id=${club_id}&sport=${sport}`);
            return await response.json();
        },
        
        reset: async (sport) => {
            const response = await fetch('api/standings.php?action=reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sport })
            });
            return await response.json();
        }
    },

    /**
     * الأخبار والوسائط
     */
    news: {
        list: async (limit = 10, offset = 0) => {
            const response = await fetch(`api/news.php?action=list&limit=${limit}&offset=${offset}`);
            return await response.json();
        },
        
        add: async (title, content, summary = '', image_url = '', author_id, club_id = null) => {
            const response = await fetch('api/news.php?action=add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content, summary, image_url, author_id, club_id })
            });
            return await response.json();
        },
        
        update: async (id, title, content, summary = '', image_url = '') => {
            const response = await fetch('api/news.php?action=update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, title, content, summary, image_url })
            });
            return await response.json();
        },
        
        delete: async (id) => {
            const response = await fetch('api/news.php?action=delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            return await response.json();
        },

        /**
         * أبرز اللحظات
         */
        highlights: async (limit = 10) => {
            const response = await fetch(`api/news.php?action=highlights&limit=${limit}`);
            return await response.json();
        },
        
        addHighlight: async (title, video_url, description = '', thumbnail_url = '', match_id = null, uploaded_by) => {
            const response = await fetch('api/news.php?action=add_highlight', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, video_url, description, thumbnail_url, match_id, uploaded_by })
            });
            return await response.json();
        },

        /**
         * البث المباشر
         */
        liveStreams: async () => {
            const response = await fetch('api/news.php?action=live_streams');
            return await response.json();
        },
        
        addLiveStream: async (channel_name, stream_url, thumbnail_url = '', match_id = null, created_by) => {
            const response = await fetch('api/news.php?action=add_live_stream', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ channel_name, stream_url, thumbnail_url, match_id, created_by })
            });
            return await response.json();
        }
    },

    /**
     * الانتقالات
     */
    transfers: {
        list: async (sport = 'football', limit = 20) => {
            const response = await fetch(`api/transfers.php?action=list&sport=${sport}&limit=${limit}`);
            return await response.json();
        },
        
        add: async (sport, player_id, from_club_id, to_club_id, transfer_date, transfer_fee = '', season = '2024-2025') => {
            const response = await fetch('api/transfers.php?action=add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sport, player_id, from_club_id, to_club_id, transfer_date, transfer_fee, season })
            });
            return await response.json();
        },
        
        delete: async (id) => {
            const response = await fetch('api/transfers.php?action=delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            return await response.json();
        }
    },

    /**
     * البطولات
     */
    tournaments: {
        list: async (sport = '') => {
            const url = sport ? `api/tournaments.php?action=list&sport=${sport}` : 'api/tournaments.php?action=list';
            const response = await fetch(url);
            return await response.json();
        },
        
        matches: async (tournament_id) => {
            const response = await fetch(`api/tournaments.php?action=matches&tournament_id=${tournament_id}`);
            return await response.json();
        },
        
        addMatch: async (tournament_id, stage, home_team_id, away_team_id, match_date = null, match_time = null, stadium_id = null) => {
            const response = await fetch('api/tournaments.php?action=add_match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tournament_id, stage, home_team_id, away_team_id, match_date, match_time, stadium_id })
            });
            return await response.json();
        },
        
        updateResult: async (id, home_team_score, away_team_score, home_team_id, away_team_id, winner_id = null) => {
            const response = await fetch('api/tournaments.php?action=update_result', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, home_team_score, away_team_score, home_team_id, away_team_id, winner_id })
            });
            return await response.json();
        },
        
        deleteMatch: async (id) => {
            const response = await fetch('api/tournaments.php?action=delete_match', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            return await response.json();
        }
    },

    /**
     * الملاعب
     */
    stadiums: {
        list: async (sport = '') => {
            const url = sport ? `api/stadiums.php?action=list&sport=${sport}` : 'api/stadiums.php?action=list';
            const response = await fetch(url);
            return await response.json();
        },
        
        add: async (name, image_url = '', location = '', capacity = 0, sport = 'football') => {
            const response = await fetch('api/stadiums.php?action=add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, image_url, location, capacity, sport })
            });
            return await response.json();
        }
    },

    /**
     * اللاعبين
     */
    players: {
        list: async (club_id = 0, sport = '') => {
            let url = 'api/players.php?action=list';
            if (club_id) url += `&club_id=${club_id}`;
            if (sport) url += `&sport=${sport}`;
            const response = await fetch(url);
            return await response.json();
        },
        
        add: async (club_id, sport, name, position = '', date_of_birth = null, photo_url = '', jersey_number = null) => {
            const response = await fetch('api/players.php?action=add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ club_id, sport, name, position, date_of_birth, photo_url, jersey_number })
            });
            return await response.json();
        },
        
        update: async (id, name = null, position = null, jersey_number = null) => {
            const response = await fetch('api/players.php?action=update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, name, position, jersey_number })
            });
            return await response.json();
        },
        
        delete: async (id) => {
            const response = await fetch('api/players.php?action=delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            return await response.json();
        }
    }
};
