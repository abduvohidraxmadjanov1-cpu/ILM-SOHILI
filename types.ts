

export enum UserRole {
  GUEST = 'GUEST',
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

export enum Language {
  UZBEK = 'O\'zbek',
  ENGLISH = 'English',
  RUSSIAN = 'Русский'
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  skill: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  explanation: string;
}

export interface CourseModule {
  id: string;
  title: string;
  progress: number; // 0-100
  isLocked: boolean;
  topics: { title: string; mastered: boolean }[];
}

export interface MockExamConfig {
  id: string;
  title: string;
  durationMinutes: number;
  questionCount: number;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  mastered: boolean;
  category: 'Math' | 'Vocabulary' | 'Grammar';
}

export interface DailyTask {
  day: string;
  focus: string;
  tasks: string[];
  estimatedTime: string;
}

export interface StudyPlan {
  targetScore: number;
  examDate: string;
  weeks: {
    weekNumber: number;
    theme: string;
    days: DailyTask[];
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number; // 0-100
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  avatar: string;
  isCurrentUser: boolean;
}

export interface ArchiveItem {
  id: string;
  title: string;
  category: 'Math' | 'Writing' | 'Reading';
  content: string;
  tags: string[];
}

export interface Scholarship {
  id: string;
  name: string;
  country: string;
  minScore: number;
  acceptanceRate: string;
  scholarshipAmount: string;
  logo: string;
  match: number; // 0-100 probability
}

export interface HistoryItem {
  id: string;
  questionPreview: string;
  skill: string;
  result: 'Correct' | 'Incorrect';
  timeSpent: string;
  date: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface ForumPost {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  category: 'Math' | 'Reading' | 'Writing' | 'General';
  upvotes: number;
  comments: number;
  isSolved: boolean;
  timestamp: string;
  tags: string[];
}

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  bio: string;
  avatar: string; 
  targetUniversity: string;
  targetScore: number;
}

export type TranslationKey = 
  | 'nav_group_hub'
  | 'nav_group_learn'
  | 'nav_group_train'
  | 'nav_group_compete'
  | 'nav_group_strategy'
  | 'nav_dashboard' 
  | 'nav_courses' 
  | 'nav_mock'
  | 'nav_planner'
  | 'nav_flashcards'
  | 'nav_analytics'
  | 'nav_rankings'
  | 'nav_focus'
  | 'nav_archive'
  | 'nav_scholarships'
  | 'nav_history'
  | 'nav_community'
  | 'nav_profile'
  | 'nav_map'
  | 'nav_duel'
  | 'nav_notes'
  | 'hero_title_1'
  | 'hero_title_2'
  | 'hero_desc'
  | 'btn_start'
  | 'btn_scholarship'
  | 'welcome_back'
  | 'exam_countdown'
  | 'skill_mastery'
  | 'study_activity'
  | 'recommended'
  | 'take_mock'
  | 'course_modules'
  | 'ai_tutor_placeholder'
  | 'check_answer'
  | 'next_challenge'
  | 'loading'
  | 'correct'
  | 'incorrect'
  | 'planner_title'
  | 'planner_desc'
  | 'generate_plan'
  | 'target_score'
  | 'exam_date'
  | 'flashcards_title'
  | 'flip_card'
  | 'mark_mastered'
  | 'mark_review'
  | 'analytics_title'
  | 'analytics_desc'
  | 'strength_profile'
  | 'score_projection'
  | 'rankings_title'
  | 'current_rank'
  | 'total_xp'
  | 'achievements'
  | 'focus_title'
  | 'focus_desc'
  | 'start_focus'
  | 'pause_focus'
  | 'reset_focus'
  | 'archive_title'
  | 'archive_desc'
  | 'search_archive'
  | 'scholarship_title'
  | 'scholarship_desc'
  | 'match_chance'
  | 'history_title'
  | 'history_desc'
  | 'hive_title'
  | 'hive_desc'
  | 'create_post'
  | 'profile_title'
  | 'profile_desc'
  | 'save_changes'
  | 'map_title'
  | 'map_desc'
  | 'voice_listening'
  | 'voice_error'
  | 'duel_title'
  | 'duel_desc'
  | 'duel_start'
  | 'omni_placeholder'
  | 'notes_title'
  | 'notes_desc'
  | 'notes_placeholder'
  | 'notes_saved'
  | 'atmosphere_title'
  | 'sound_brown'
  | 'sound_pink'
  | 'sound_off'
  | 'scratchpad_toggle'
  | 'scratchpad_clear'
  | 'scratchpad_analyze'
  | 'ai_analyzing_work'
  | 'ai_vision_insight'
  | 'voice_answer_hint'
  | 'exam_section_rw'
  | 'exam_section_math'
  | 'exam_tool_calc'
  | 'exam_tool_ref'
  | 'exam_tool_mark'
  | 'exam_btn_review'
  | 'exam_btn_next'
  | 'exam_btn_back'
  | 'exam_review_title'
  | 'exam_legend_answered'
  | 'exam_legend_unanswered'
  | 'exam_legend_flagged'
  | 'exam_exit'
  | 'exam_hide_timer'
  | 'exam_show_timer'
  | 'landing_stat_active'
  | 'landing_stat_solved'
  | 'landing_stat_success'
  | 'landing_hero_badge'
  | 'landing_cta_primary'
  | 'landing_cta_secondary'
  | 'landing_protocol_title'
  | 'landing_step_1_title'
  | 'landing_step_1_desc'
  | 'landing_step_2_title'
  | 'landing_step_2_desc'
  | 'landing_step_3_title'
  | 'landing_step_3_desc'
  | 'landing_universities_title'
  | 'landing_footer_rights'
  | 'landing_footer_system'
  | 'diag_init'
  | 'diag_scan'
  | 'diag_math'
  | 'diag_rw'
  | 'diag_complete'
  | 'diag_analyzing'
  | 'omni_dashboard'
  | 'omni_practice'
  | 'omni_notes'
  | 'omni_mock'
  | 'omni_duel'
  | 'omni_map'
  | 'omni_profile'
  | 'omni_community';