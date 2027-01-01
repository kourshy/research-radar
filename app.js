// ==== I18n ====

  // UI dictionary (English only). Scientific text (titles, authors, abstracts) is never translated.
  window.RR_I18N = {
    en: {
      'app.name': 'Research Radar', 'app.online_note': 'This dashboard needs internet access; articles must be downloaded lawfully from the publisher.',
      'nav.dashboard': 'Dashboard', 'nav.feed': 'Feed', 'nav.explorer': 'Explorer', 'nav.projects': 'My Research', 'nav.following': 'Following', 'nav.library': 'Library', 'nav.sources': 'Sources', 'nav.monitor': 'Engine Monitor', 'nav.settings': 'Settings', 'nav.section.main': 'Reading', 'nav.section.manage': 'Manage', 'nav.version': 'Version',
      'common.loading': 'Loading…', 'common.empty': 'Nothing here yet', 'common.error': 'Something went wrong', 'common.retry': 'Retry', 'common.save': 'Save', 'common.cancel': 'Cancel', 'common.close': 'Close', 'common.delete': 'Delete', 'common.edit': 'Edit', 'common.add': 'Add', 'common.search': 'Search', 'common.apply': 'Apply', 'common.clear': 'Clear', 'common.yes': 'Yes', 'common.no': 'No', 'common.unknown': 'Unknown', 'common.all': 'All', 'common.none': 'None', 'common.back': 'Back', 'common.open': 'Open', 'common.download': 'Download', 'common.export': 'Export', 'common.confirm': 'Confirm', 'common.actions': 'Actions', 'common.name': 'Name', 'common.status': 'Status', 'common.type': 'Type', 'common.active': 'Active', 'common.inactive': 'Inactive', 'common.enabled': 'Enabled', 'common.disabled': 'Disabled', 'common.updated': 'Updated', 'common.saved_ok': 'Saved', 'common.copied': 'Copied to clipboard', 'common.copy_all': 'Copy all', 'common.export_fallback': 'If the download did not start (the Apps Script sandbox may block it), copy the text below and save it yourself as this file.', 'common.failed': 'Failed', 'common.view_all': 'View all', 'common.date': 'Date', 'common.notes': 'Notes', 'common.optional': 'optional', 'common.of': 'of', 'common.page': 'Page', 'common.total': 'Total', 'common.results': '{n} results', 'common.language': 'Language', 'common.manual': 'Manual / User-authored', 'common.select': 'Select…', 'common.confirm_delete': 'Delete this item? This cannot be undone.', 'common.working': 'Working…', 'common.theme': 'Theme', 'common.minutes_short': 'm', 'common.none_yet': 'Nothing to show yet', 'common.done': 'Done', 'common.remove': 'Remove', 'common.on': 'on', 'common.off': 'off',
      'dash.title': 'Dashboard', 'dash.kpi_new_today': 'Discovered today', 'dash.kpi_new_7d': 'Discovered in 7 days', 'dash.kpi_eligible': 'In feed (all time)', 'dash.kpi_unread_7d': 'Unread this week', 'dash.kpi_saved': 'Saved in library', 'dash.kpi_needs_review': 'Needs your review', 'dash.last_runs': 'Recent engine runs', 'dash.no_runs': 'No engine run yet. Use “Run now” in the Engine Monitor.', 'dash.per_project': 'Eligible articles per project (this week / total)', 'dash.per_cluster': 'Eligible articles per cluster (this week)', 'dash.alerts': 'Attention', 'dash.no_alerts': 'No alerts', 'dash.trend': 'Publication counts per week', 'dash.trend_note': 'Counts cover only the monitored sources active in each week; they are not a measure of novelty, impact or research gaps.', 'dash.trend_empty': 'Trend snapshot not computed yet; it is produced by the engine’s daily maintenance job.', 'dash.fulltext_title': 'Full-text access (articles checked)', 'dash.go_feed': 'Open feed', 'dash.alert_review': 'One or more jobs need your manual review (see Engine Monitor).', 'dash.alert_failed': 'One or more jobs failed permanently (see Engine Monitor).', 'dash.run_outcome_running': 'running', 'dash.run_outcome_success': 'success', 'dash.run_outcome_partial': 'partial', 'dash.run_outcome_failed': 'failed', 'dash.run_outcome_skipped_overlap': 'skipped (another run active)', 'dash.run_outcome_skipped_paused': 'skipped (paused)', 'dash.run_outcome_stopped_time_budget': 'stopped (time budget)', 'dash.run_outcome_aborted': 'aborted', 'dash.trigger_manual': 'manual', 'dash.trigger_scheduled': 'scheduled', 'dash.trigger_continuation': 'continuation', 'dash.trigger_setup': 'setup',
      'feed.title': 'Feed', 'feed.subtitle': 'Articles that passed the anchor rules and your project thresholds. Nothing is hidden by a display cap — use filters and pagination.', 'feed.explorer_title': 'Explorer', 'feed.explorer_subtitle': 'Every discovered article, including non-eligible and flagged ones.', 'feed.search_ph': 'Exact phrase in title, abstract, authors, venue, DOI…', 'feed.filter_project': 'Project', 'feed.filter_cluster': 'Cluster', 'feed.filter_source': 'Source', 'feed.filter_type': 'Article type', 'feed.filter_read': 'Reading status', 'feed.filter_fulltext': 'Full text', 'feed.filter_status': 'Status', 'feed.filter_from': 'From', 'feed.filter_to': 'To', 'feed.filter_discovered': 'by discovery date', 'feed.sort_priority': 'Priority', 'feed.sort_relevance': 'Relevance', 'feed.sort_published': 'Published date', 'feed.sort_discovered': 'Discovery date', 'feed.sort_title': 'Title', 'feed.empty': 'No article matches. The engine may not have run yet, or the filters are too narrow.', 'feed.published': 'Published', 'feed.discovered': 'discovered', 'feed.why': 'Why', 'feed.no_fulltext': 'metadata only', 'feed.has_fulltext': 'structured full text', 'feed.pdf_only': 'PDF link only', 'feed.save': 'Save', 'feed.saved': 'Saved', 'feed.unsave': 'Unsave', 'feed.mark_read': 'Mark read', 'feed.mark_reading': 'Reading', 'feed.mark_unread': 'Unread', 'feed.open_source': 'Open source', 'feed.review_notice': 'Possible duplicate — needs your review', 'feed.retracted': 'Retraction reported', 'feed.excluded': 'Excluded', 'feed.project_none': 'No project', 'feed.min_score': 'Min relevance', 'feed.type_preprint': 'Preprint', 'feed.type_journal-article': 'Journal article', 'feed.type_proceedings-article': 'Proceedings', 'feed.type_book': 'Book', 'feed.type_other': 'Other', 'feed.read_unread': 'Unread', 'feed.read_reading': 'Reading', 'feed.read_read': 'Read', 'feed.read_skipped': 'Skipped', 'feed.status_active': 'Active', 'feed.status_needs_review': 'Needs review', 'feed.status_excluded': 'Excluded', 'feed.status_retracted': 'Retracted', 'feed.status_merged': 'Merged', 'feed.filters_toggle': 'Filters', 'feed.title_only': 'title only', 'feed.multi': 'multi-cluster', 'feed.score_label': 'relevance', 'feed.priority_label': 'priority',
      'art.metadata': 'Metadata', 'art.abstract': 'Abstract (source metadata)', 'art.no_abstract': 'No abstract was provided by the source; nothing has been generated.', 'art.links': 'Links', 'art.doi': 'DOI', 'art.arxiv': 'arXiv', 'art.versions': 'Versions', 'art.sources': 'Sources', 'art.scores': 'Relevance and priority', 'art.score_for': 'for', 'art.not_matched': 'No project vocabulary matched this article.', 'art.eligible': 'In feed', 'art.not_eligible': 'Not in feed', 'art.reason_ok': 'passes threshold', 'art.reason_below_threshold': 'below project threshold', 'art.reason_insufficient_evidence': 'insufficient anchor evidence', 'art.reason_negative_penalty': 'negative-term penalty', 'art.matched_terms': 'Matched terms', 'art.anchors': 'Anchors present', 'art.penalty': 'Penalty', 'art.note_abstract_missing': 'No abstract; score based on available fields', 'art.note_title_only_capped': 'Only the title was available; relevance capped', 'art.note_no_publication_date': 'No publication date; freshness = 0', 'art.note_negative_penalty': 'Negative term(s) penalised', 'art.freshness': 'Freshness', 'art.following': 'Following', 'art.priority': 'Priority', 'art.relevance': 'Relevance', 'art.fulltext': 'Full-text access', 'art.access_unchecked': 'Not checked yet', 'art.access_fulltext_html': 'Structured HTML (verbatim excerpts)', 'art.access_fulltext_xml': 'Structured XML (verbatim excerpts)', 'art.access_pdf_only': 'PDF link — not extracted', 'art.access_metadata_only': 'Metadata only', 'art.access_paywalled': 'Paywalled', 'art.access_error': 'Check failed', 'art.access_needs_review': 'Needs review (structure uncertain)', 'art.check_now': 'Check full text now', 'art.checking': 'Checking…', 'art.excerpts': 'Excerpts', 'art.excerpts_extractive': 'Verbatim extracts (not a summary)', 'art.excerpts_manual': 'My summary', 'art.excerpts_mt': 'Machine translation — unreviewed', 'art.no_excerpts': 'No structured open full text was found, so no excerpt was produced. Read the paper yourself and record your analysis.', 'art.excerpt_note': 'Each excerpt copies the first sentences of the labelled section of the source; formulas appear as [formula].', 'art.translate_btn': 'Machine-translate excerpts', 'art.mt_warning': 'Machine translation is off. It can be enabled in Settings → Translation; it is never the same as your scientific analysis.', 'art.manual_summary': 'My summary (manual)', 'art.manual_summary_ph': 'Write your own summary…', 'art.analysis': 'My analysis (English, manual)', 'art.analysis_none': 'No analysis recorded yet.', 'art.analysis_new': 'Add analysis for a project', 'art.f_research_problem': 'Research problem', 'art.f_physical_system': 'Physical system', 'art.f_theoretical_framework': 'Theoretical framework', 'art.f_governing_equations': 'Governing equations and notation (LaTeX)', 'art.f_methods': 'Methods', 'art.f_results': 'Results', 'art.f_assumptions_limitations': 'Assumptions and limitations', 'art.f_relation_to_my_research': 'Relation to my research', 'art.f_open_questions': 'Open questions', 'art.f_verification_notes': 'Verification notes', 'art.f_notes': 'Notes', 'art.review_title': 'Needs your decision', 'art.review_approve': 'Keep as a separate article', 'art.review_exclude': 'Exclude from feed', 'art.merge_title': 'Merge duplicate', 'art.merge_keep': 'Keep', 'art.merge_drop': 'Merge away', 'art.merge_btn': 'Merge', 'art.merged_list': 'Merged into this article', 'art.lawful_download': 'Lawful download', 'art.offline_note': 'Saving for offline reading means downloading the lawful file from the publisher or exporting a readable copy of metadata and notes; this web app itself is not offline.', 'art.export_md': 'Export reading copy (Markdown)', 'art.export_bib': 'Export BibTeX', 'art.lawful_url': 'Lawful link', 'art.reason': 'Reason', 'art.provider': 'Provider', 'art.checked_at': 'Checked', 'art.attempts': 'Attempts', 'art.library': 'Library status', 'art.read_status': 'Reading status', 'art.priority_label': 'My priority', 'art.tags': 'Tags', 'art.tags_ph': 'comma separated', 'art.my_notes': 'My notes', 'art.project_for_analysis': 'Project (optional)', 'art.general_analysis': 'General (no project)', 'art.citation_count': 'Citations reported by source (not used in ranking)', 'art.subjects': 'Subjects / keywords', 'art.keywords': 'Keywords', 'art.venue': 'Venue', 'art.published_at': 'Published', 'art.journal_published_at': 'Journal version', 'art.first_preprint_at': 'First preprint', 'art.first_seen_at': 'Discovered', 'art.type': 'Type', 'art.oa': 'Open access link', 'art.save_analysis': 'Save analysis', 'art.delete_analysis': 'Delete analysis', 'art.link_evidence': 'link evidence', 'art.version_preprint': 'Preprint', 'art.version_published': 'Published', 'art.version_accepted': 'Accepted manuscript', 'art.version_other': 'Other version', 'art.explain_title': 'Why this score', 'art.retraction_notice': 'A retraction was reported by the source.', 'art.source_count': 'sources', 'art.copy_link': 'Copy link', 'art.no_date': 'no date', 'art.check_reason_note': 'PDF text extraction is not performed automatically because its reliability cannot be guaranteed in this environment.', 'art.manual_summary_en': 'My summary (English)', 'art.summary_lang': 'Summary language', 'art.latex_hint': 'Stored as plain text and shown verbatim; it is not rendered.', 'art.deleted': 'Deleted',
      'proj.title': 'My Research', 'proj.subtitle': 'Projects, clusters, keywords and ranking weights. Changes take effect on the next run or after “Rescore all”.', 'proj.tab_projects': 'Projects', 'proj.tab_clusters': 'Clusters', 'proj.tab_keywords': 'Keywords', 'proj.tab_weights': 'Ranking weights', 'proj.threshold': 'Feed threshold (relevance)', 'proj.min_evidence': 'Min evidence weight', 'proj.priority': 'Priority', 'proj.description': 'Description', 'proj.cluster_projects': 'Projects', 'proj.tier_core': 'Core', 'proj.tier_adjacent': 'Adjacent', 'proj.tier_exploratory': 'Exploratory', 'proj.color': 'Colour', 'proj.active_hint': 'Inactive projects are not scored.',
      'kw.add': 'Add keyword', 'kw.edit': 'Edit keyword', 'kw.term': 'Term', 'kw.synonyms': 'Synonyms', 'kw.synonyms_ph': 'one per line or comma separated', 'kw.type': 'Type', 'kw.type_core': 'core (specific term)', 'kw.type_contextual': 'contextual (needs anchor)', 'kw.type_context': 'context (generic word, never sufficient)', 'kw.type_anchor': 'anchor (defines a group)', 'kw.type_negative': 'negative (penalty)', 'kw.match_mode': 'Match mode', 'kw.mm_phrase': 'phrase (dash/space/plural tolerant)', 'kw.mm_word': 'word', 'kw.mm_abbrev': 'abbrev (case-sensitive: AFM, NV, BEC)', 'kw.mm_prefix': 'prefix', 'kw.anchor_required': 'Requires anchor', 'kw.anchor_group': 'Anchor group(s)', 'kw.weight': 'Weight', 'kw.query_enabled': 'Use in discovery queries', 'kw.query_group': 'Query group', 'kw.invalid_rows': 'Rows with invalid values (ignored by the engine)', 'kw.invalid_hint': 'Fix these in the Keywords sheet or here.', 'kw.count': '{n} keywords', 'kw.cluster': 'Cluster', 'kw.project': 'Project', 'kw.type_hint_core': 'Specific phrase such as “cavity magnonics”. Counts on its own.', 'kw.type_hint_contextual': 'Broad phrase such as “strong coupling”. Counts only when an anchor is present.', 'kw.type_hint_context': 'Generic single word such as “quantum”. Never sufficient for the feed.', 'kw.type_hint_anchor': 'Membership term of an anchor group (MAGNON, CAVITY, SPIN…).', 'kw.type_hint_negative': 'Penalty points subtracted from relevance when the term is present.', 'kw.none_cluster': 'shared / none',
      'weights.title': 'Ranking weights', 'weights.subtitle': 'Initial design values; adjust and rescore. Weights never change automatically.', 'weights.w_title': 'Title weight', 'weights.w_abstract': 'Abstract weight', 'weights.w_subjects': 'Subjects weight', 'weights.sat_title': 'Title saturation', 'weights.sat_abstract': 'Abstract saturation', 'weights.sat_subjects': 'Subjects saturation', 'weights.ctx_factor': 'Contextual factor', 'weights.bonus': 'Multi-cluster bonus', 'weights.max_bonus': 'Max bonus', 'weights.title_cap': 'Cap when only title available', 'weights.title_mul': 'Title-only multiplier', 'weights.pw_relevance': 'Priority: relevance', 'weights.pw_freshness': 'Priority: freshness', 'weights.pw_following': 'Priority: following', 'weights.half_preprint': 'Freshness half-life: preprint (days)', 'weights.half_published': 'Freshness half-life: journal article (days)', 'weights.half_other': 'Freshness half-life: other (days)', 'weights.follow_first': 'Following: first author', 'weights.follow_coauthor': 'Following: co-author', 'weights.follow_venue': 'Following: venue', 'weights.follow_group': 'Following: group member', 'weights.rescore': 'Rescore all articles', 'weights.rescore_hint': 'Queues a rescore job; it runs in batches on the next engine run.', 'weights.rescore_queued': 'Rescore job queued. Run the engine to apply it.', 'weights.groups': 'Discovery query groups', 'weights.groups_hint': 'Built from active keywords with “use in discovery queries”.',
      'fol.title': 'Following', 'fol.subtitle': 'Authors, journals and groups. Following affects only the priority score; it never overrides the relevance threshold.', 'fol.entity_author': 'Author', 'fol.entity_journal': 'Journal', 'fol.entity_group': 'Group', 'fol.identifier': 'Identifier', 'fol.identifier_ph': 'orcid:0000-0002-1825-0097 · issn:… · name:…', 'fol.display_name': 'Display name', 'fol.aliases': 'Aliases / members', 'fol.aliases_ph': 'one per line', 'fol.source_hint': 'Origin (e.g. Google Scholar label)', 'fol.empty': 'No followed entity yet.', 'fol.orcid_hint': 'Use identifier “orcid:…” to let the ORCID source fetch an author’s works.', 'fol.add': 'Add',
      'lib.title': 'Library', 'lib.subtitle': 'Your reading state, notes and exports. Saving never changes the ranking.', 'lib.tab_unread': 'Unread', 'lib.tab_reading': 'Reading', 'lib.tab_read': 'Read', 'lib.tab_saved': 'Saved', 'lib.tab_skipped': 'Skipped', 'lib.export_md': 'Export selected (Markdown)', 'lib.export_bib': 'Export selected (BibTeX)', 'lib.export_json': 'Export selected (JSON)', 'lib.select': 'Select', 'lib.offline_status': 'Offline copy', 'lib.exported': 'exported', 'lib.empty': 'No articles in this list.',
      'src.title': 'Sources', 'src.subtitle': 'Discovery and full-text sources. Health is updated by the engine; “Check” tests the connection now.', 'src.group_preprint': 'Preprints', 'src.group_metadata': 'Metadata', 'src.group_enrichment': 'Enrichment', 'src.group_oa': 'Open access', 'src.group_fulltext': 'Full text', 'src.group_following': 'Following', 'src.group_publisher_feed': 'Publisher feed', 'src.health_unknown': 'Not checked', 'src.health_ok': 'OK', 'src.health_warning': 'Warning', 'src.health_error': 'Error', 'src.health_needs_setup': 'Needs setup', 'src.health_disabled': 'Disabled', 'src.last_run': 'Last run', 'src.last_success': 'Last success', 'src.interval': 'Interval (min)', 'src.check': 'Check now', 'src.checking': 'Checking…', 'src.config': 'Configure', 'src.endpoint': 'Feed URL (https)', 'src.query_groups': 'Query groups (empty = all)', 'src.item_limit': 'Max items per run', 'src.key_status': 'Credential', 'src.key_missing': 'missing', 'src.key_ok': 'set', 'src.key_none': 'not needed', 'src.secrets': 'Optional credentials (stored in Script Properties, never in sheets or the browser)', 'src.secret_openalex': 'OpenAlex API key (optional; raises the free daily budget)', 'src.secret_s2': 'Semantic Scholar API key (required for that source)', 'src.secret_crossref': 'Crossref contact e-mail (polite pool, optional)', 'src.secret_unpaywall': 'Unpaywall contact e-mail (required for that source)', 'src.secret_set': 'Save', 'src.secret_clear': 'Clear', 'src.secret_note': 'Values are sent only to Google and shown back only as “set / not set”.', 'src.adapter': 'Adapter', 'src.cap_discover': 'discovery', 'src.cap_enrich': 'enrichment', 'src.cap_fulltext': 'full text', 'src.discover': 'Discovery', 'src.rss_hint': 'RSS/Atom template: paste an https feed URL and enable. Feed items are matched by DOI/title like any other source.',
      'mon.title': 'Engine Monitor', 'mon.subtitle': 'Queue, run history, logs and the scheduler. One trigger drives all sources.', 'mon.run_now': 'Run now', 'mon.running': 'Running…', 'mon.pause': 'Pause schedule', 'mon.resume': 'Resume schedule', 'mon.schedule': 'Schedule', 'mon.schedule_mode': 'Mode', 'mon.mode_interval': 'Every N hours', 'mon.mode_daily': 'Daily at hours', 'mon.interval_hours': 'Interval (hours)', 'mon.daily_hours': 'Hours (comma separated, local time)', 'mon.timezone': 'Time zone (IANA)', 'mon.create_trigger': 'Create / update trigger', 'mon.remove_trigger': 'Remove trigger', 'mon.no_trigger': 'No scheduled trigger. The engine runs only when you click “Run now”.', 'mon.trigger_active': 'Scheduled trigger active', 'mon.paused': 'Schedule paused', 'mon.continuation_pending': 'Continuation run pending', 'mon.quota_note': 'Apps Script limits (consumer): 6 min per execution, 90 min of triggers per day, 20 triggers per script.', 'mon.jobs': 'Job queue', 'mon.runs': 'Run history', 'mon.logs': 'Logs', 'mon.retry': 'Retry now', 'mon.dismiss': 'Dismiss', 'mon.job_type': 'Type', 'mon.attempts': 'Attempts', 'mon.next_attempt': 'Next attempt', 'mon.last_error': 'Last error', 'mon.outcome': 'Outcome', 'mon.duration': 'Duration', 'mon.trigger': 'Trigger', 'mon.summary': 'Summary', 'mon.severity': 'Severity', 'mon.all': 'All', 'mon.rescore': 'Rescore all', 'mon.no_jobs': 'No pending jobs.', 'mon.no_runs': 'No runs yet.', 'mon.no_logs': 'No log entries.', 'mon.started': 'Started', 'mon.new': 'New', 'mon.eligible': 'Eligible', 'mon.job_status_queued': 'queued', 'mon.job_status_running': 'running', 'mon.job_status_retry_wait': 'waiting to retry', 'mon.job_status_done': 'done', 'mon.job_status_skipped': 'skipped', 'mon.job_status_failed': 'failed', 'mon.job_status_manual_review': 'needs manual review', 'mon.run_result': 'Run finished: {outcome} — {summary}', 'mon.show_finished': 'Show finished jobs', 'mon.sources': 'Source health', 'mon.engine_state': 'Engine state', 'mon.lease_note': 'Runs hold a lease instead of a lock; overlapping triggers are skipped.', 'mon.explain_retry': '429/5xx/network errors retry with growing delays; 401/403/bad requests go to manual review.',
      'set.title': 'Settings', 'set.subtitle': 'Preferences and engine parameters. Read-only system values are shown for information.', 'set.category_general': 'General', 'set.category_schedule': 'Schedule', 'set.category_engine': 'Engine', 'set.category_discovery': 'Discovery', 'set.category_ranking': 'Ranking', 'set.category_fulltext': 'Full text', 'set.category_enrichment': 'Enrichment', 'set.category_translation': 'Translation', 'set.category_maintenance': 'Maintenance & backup', 'set.category_system': 'System (read-only)', 'set.save': 'Save settings', 'set.saved': '{n} setting(s) saved', 'set.value': 'Value', 'set.default': 'Default', 'set.description': 'Description', 'set.setup': 'Setup', 'set.setup_hint': 'Creates missing sheets/columns and default settings without touching existing data.', 'set.run_setup': 'Run setup / repair', 'set.restore_seed': 'Re-insert missing seed rows', 'set.setup_result': 'Setup: {r}', 'set.backup_now': 'Backup to Drive now', 'set.backup_hint': 'Writes a JSON copy of all tables to a “Research Radar Backups” folder in your Drive (keeps the newest 10).', 'set.restore_file': 'Restore from backup file', 'set.restore_mode': 'Mode', 'set.restore_insert': 'Insert missing rows only (safest)', 'set.restore_upsert': 'Update existing rows from the backup', 'set.restore_hint': 'Restore never deletes anything.', 'set.export_json': 'Export JSON (all tables)', 'set.csv_table': 'Table', 'set.export_csv': 'Export CSV', 'set.audit': 'Security audit', 'set.audit_ok': 'No secret found in sheets or logs.', 'set.audit_issues': 'Secret found in: {w}', 'set.version': 'App version', 'set.schema': 'Schema version', 'set.mt_warning': 'Machine translation (LanguageApp) is OFF by default. Even when on, its output is labelled and never counts as scientific analysis.', 'set.danger': 'Maintenance', 'set.readonly': 'read-only', 'set.owner': 'Owner account', 'set.spreadsheet': 'Spreadsheet ID', 'set.engine_state': 'Engine', 'set.restore_ok': 'Restore done: {r}', 'set.saved_partial': 'Saved {n}; errors: {e}', 'set.open_sheet': 'Open spreadsheet', 'set.enabled_label': 'Enabled',
      'err.FORBIDDEN': 'This account is not the owner of this Research Radar deployment.', 'err.OWNER_NOT_CONFIGURED': 'Owner account not recorded. Run ResearchRadar_setup() once in the Apps Script editor.', 'err.NOT_FOUND': 'Item not found.', 'err.VALIDATION': 'Invalid input.', 'err.INVALID_SETTING': 'Invalid setting value.', 'err.SETTING_READ_ONLY': 'This setting is read-only.', 'err.MT_DISABLED': 'Machine translation is off.', 'err.NO_EXCERPTS': 'No excerpts to translate.', 'err.SCHEMA_MISMATCH': 'Sheet columns do not match this version. See docs/SCHEMA.md.', 'err.NO_SPREADSHEET': 'No spreadsheet bound to the script. Run setup first.', 'err.DUPLICATE_KEY': 'An item with the same key already exists.', 'err.network': 'Could not reach the server. Check your connection and sign-in.',
      'lang.name': 'English'
,
      // v1.1: topic graph, lean dashboard, single project
      'nav.graph': 'Topic Graph', 'graph.title': 'Topic Graph', 'graph.subtitle': 'How your topic clusters relate: a connection means feed articles that touch both clusters.', 'graph.range_all': 'All time', 'graph.range_30d': 'Last 30 days', 'graph.live': 'Live', 'graph.updated': 'Updated', 'graph.refresh': 'Refresh', 'graph.hint': 'Drag a cluster to rearrange · scroll to zoom · drag the background to pan · click for details', 'graph.zoom_in': 'Zoom in', 'graph.zoom_out': 'Zoom out', 'graph.reset': 'Reset view', 'graph.legend': 'Cluster tier', 'graph.empty': 'No scored articles yet. Run the engine once to build the graph.', 'graph.in_feed': 'In feed (all time)', 'graph.last_30d': 'Last 30 days', 'graph.last_7d': 'Last 7 days', 'graph.matched_total': 'Matched articles', 'graph.top_terms': 'Most frequent matched terms (last 90 days)', 'graph.related': 'Related clusters', 'graph.shared': 'shared articles', 'graph.shared_recent': 'in the last 30 days', 'graph.open_feed': 'Show in feed', 'graph.select_hint': 'Select a cluster or a connection to see its details.', 'graph.connection': 'Connection', 'graph.articles': 'articles', 'graph.stronger': 'thicker line = more shared articles', 'proj.inactive_projects': 'Inactive projects', 'proj.inactive_hint': 'Inactive projects are kept for reference and take no part in scoring. Reactivate or delete them here.', 'proj.threshold_hint': 'Minimum relevance for core clusters; adjacent and exploratory clusters need extra points (see Weights).', 'proj.single_hint': 'All topic clusters belong to this project. Add another project when you want a separate feed for a new topic.', 'weights.tier_adjacent': 'Extra points: adjacent clusters', 'weights.tier_exploratory': 'Extra points: exploratory clusters', 'src.max_pages': 'Max pages per query group and run', 'src.max_pages_hint': 'Lower it for slow sources (Crossref ≈ 5 s per request). Empty = the global setting.', 'dash.engine': 'Engine', 'dash.last_run': 'Last run', 'dash.no_run_yet': 'No run yet', 'dash.clusters_7d': 'Clusters · last 7 days', 'dash.projects_active': 'Active projects', 'art.why': 'Why this article', 'art.threshold_used': 'threshold', 'art.tier': 'tier', 'art.open_page': 'Open article page',
      // installable app (PWA)
      'pwa.signin_title': 'Sign in', 'pwa.signin_hint': 'Sign in with the Google account that owns this Research Radar.', 'pwa.session_expired': 'Your session has expired. Sign in again to continue.',
      'pwa.signin_denied': 'Sign-in was rejected. Use the Google account that owns this Research Radar.', 'pwa.throttled': 'Verifying your sign-in — one moment…', 'pwa.verifying': 'Signing in…',
      'pwa.setup_backend': 'This page is not connected to a backend yet. The owner must set backendUrl in config.js.', 'pwa.setup_client': 'Sign-in is not configured yet. The owner must set googleClientId in config.js.',
      'pwa.setup_not_json': 'The backend did not answer as expected. If it was just deployed, check that the Apps Script deployment is a web app with access “Anyone” and that backendUrl ends with /exec.',
      'pwa.signout': 'Sign out', 'pwa.install': 'Install app', 'pwa.installed': 'App installed', 'pwa.install_hint': 'From the browser menu choose “Install app” or “Add to Home screen”.',
      'pwa.install_hint_ios': 'On iPhone: tap Share, then “Add to Home Screen”.', 'pwa.downloaded': 'Downloading {name}', 'err.UNAUTHENTICATED': 'Please sign in again.', 'err.SETUP': 'Setup required',
      // v1.3: brand identity, bottom tabs, pull to refresh
      'app.tagline': 'Literature radar', 'pwa.refresh': 'Pull to refresh', 'pwa.refreshing': 'Updating…',
      // v1.5: automatic upgrade after a code update, hidden score rows of inactive projects
      'app.upgraded': 'Research Radar was updated: {notes}. A rescore is queued and runs with the next engine run (“Run now”).',
      'app.upgraded_plain': 'taxonomy and schema',
      'art.hidden_scores': '{n} score row(s) of inactive projects are hidden here; the pending rescore rebuilds them.',
      'art.hidden_only': 'Only inactive projects scored this article so far. The pending rescore (next engine run) rebuilds its score.'
    }
  };


// ==== Brand ====

  // GENERATED by tools/make_brand.js from pwa/brand/pack — do not edit. The brand mark as data URIs so that
  // the UI needs no image request (works inside the Apps Script iframe and in the installable app).
  window.RR_BRAND = {
    logo: {
      light: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAHyUlEQVR42u2dbYhdxRnH5+4mu8lmd++95znPnTGbWIPRREsMbXw3JntPFREsRaPiG0hRPySFLjQvNYlIrWuL+sEXhFLjJz9ILLQfWmpto20FbaooikpiRGylSoNRNG1DNrt3z6mTzMp1vSe5uztzc2fn/4eHwC7Z8wzP78ycZ16eEQKCIAiCIAiCIAiCIAiCIAiCIAiCIAiCZiZidQ6xGiZW9zWw4Tq77yTYz4z93Jj2YyuxuoNYfZdYnV2OZbcQPQjkDAC4kVhlnlpKrA4Rq90GkLXluDIXUQ0HgEa2n1g9SqxWCtGLAAcIQH3v8GdidRn1UwGRDg+AenuOWK1AtMMFQNuo/k6IYjkPUQ8TgAl7g1gtR+TDBUDbQWL1PUQ/XAC01YjVegAQLgATmcJmABAuABMQrAcAYdsYsboKAIRtnxOrMwFA2PZqOa50AYCw7R4AELaN6GVmABC2PdMTyh4DAJCbGl4KAKY+vbqTWD09DftVnTX6/U5jvyVWrxOrwy2A4A8AYGr2Tqt8jln16LzdwDHmcKp4OQBoQwC+6r88i1jtcgTB/QCgzQE42gbiwhfDwo+J1bhlAP5ZimQnAGhzAOracqsDCM4FAJ4AYNqzzTIAdwGA5mxvO7QnjlUHsfqLRQB2AQCPegDTppUWh4JPSyXuBAAeAWDa9Ttbk0JRLBcDAP8AuM7iMDAIADwDIGIZWRwGbgEAngHQ19en2/aepbYNAQDPADBte8FS2+4EAH4C8CdLbdsGAPwE4CVLbdsCADwDoL+/X68PfGSpbT8AAN6lgfJUi2ng9QDAv3mADRZ3B10AAHyaCqaFuvt/xVK7xqNYRgDAr7WAK23uCZg/f34BAHgCQBTLBcTqXYsAPC1ms2YTACWq6K7/Kcv7ATYAAA8AKJa5w1QHsxl8vZawFAC0OQBRrErE6tcONoW+1t0dFwBAmwJQItlJrG4mVh862hU8JGa7TgYA+y8XIrtKiOxKIbKLpuZvzHIesTqPWP3E4mpfIzsUsYwBgCUAMiFErSqW1BKxfTwRz6aJeHs8EW/XEvH7WiI216piIBvM/bLvJlbPEqt/EasjLToe9ksRgloBQC0RveOJeCxNxGiWiExbOsnGEzEyWhUPjg6KeTl+rnZ4CmiyachOBwAWAKglgtNEvJ6awDcKvgFg4t+/jVQL5Rxff9oiAB4RocglALW1Ym6aiBfzgp5nR6qFXe+v7vzaTtyIKnNNZXCnxaajWEUAYIYA6DE/TcSPjvfWH8/evWTOlhx/l5qTyK4AuEGEJFcAjA6KrjQR/54uAB+s7hw5pSJX5fh8q6Pg7+zuLhYAgAUA0u+IanaCcX/CskmmfzZWFdkV36C9xLI3x2/bU777iGVJhCZnACRiU7NvfyMA9Efh0LKiXot/PCc11LN//7B1+odiGWYBaYcA3D+V7r8RBPec3ZeaDRnXOEwN/xdMOZgWDwF3NzMEZDmme4Cty/tT87c/IVaLc/y/d4bBv0yELIc9wPXHy/2zE5gG4Nol5Vrd33++RJXOBgtBOjX8+zT8PaB7EBG6XAEwlohYz+5NBwD9+4ODhXSRlGkz27OJ1RnE6j9T8HUPxQGWhW3pPMCgEOOJeKLZN34yKI+uWJDmTNHmpYbfb3KD55PEsg+Rb8FM4Ggi1FhVHJgKANo+uLQzW6Jkmvf2RqQWTH5WD/UIU2Yuzz+9ZLwOEW/xWsAz53av+3xtIR1vsvs/sKYjW7M4PtGzftG4LZIa7A3QF0s+QCyLiPZJAED29oobTy/veOviOVmt2hiCiZ+9efHc7MJFcdpkV351TnsuN1u5dPn3h4jVgBCnIdAnCwAzadN7SkXuG1pWzHZf2JWNVAtfTvYcrhayFy/oytafUcxkZUrP06nhopw2VSnW4/xSBLgdADDPuWhi0mZAyvRbA5yuXMjZwoqc0YWQJap0IIoeAGBh0ibPNiOKngAQkdSTNi87qO//bUTSAwDMl/oyYvVfyxDs0SeCEE0PADDPvB2bOAMGoLcUFxwc5MhNDaE2A8AMBbGDAx0HiOUiRNUDACZN2tiE4LliUSI19AEA8/yHHHwPbEFkPQEgiivzzD1AVg92RDmrhlCbAWB8+KZZtLEJgd5QitTQBwCMH0MOhoIdiLAnAPSXKh3mAKjt1PAaRNkDAI5+D7BaSKw+tp0aRkgN/QDA+HO1eXOtpoZlIqSGPgAgREn7tMPB98AmRNsLAI6mhr3HjmpZXjWMsWroBQDGr/MdVAPZG3EFqaEPABjftjsYCh5H1D0BICqrORZv/cCqoW8AGP9OI1afWYbgE+JZfBXcbALA+HiTg9Tw+SiqdAIATwpFHjvShVXDYAGIYlUkVu872FC6CgB4UiqWWK1xUCtwL1HjMjQAoA1rBROrYWwoDRiAmCtdDs4WhJsa+lgtfBoFIZqtGDIAADwpF0+sbnMwFPyxGAW2odRXAIpF1mcLfuMAgo0AwJMLIyiWbPF20DBTQ9+vjCFWVzg4WxBOajgb7gwiVg9jQ2nAAJRjpc8WvOkgNbwWAHhybdwXH4TnEKvDtlcNo1idCgA8uTiSWP3QwVDw12Ik58xmAFaYq1jq7d4p2nA7XLEWRUdTw43Gn+FptKO+PfX//ywBQRAEQRAEQRAEQRAEQRAEQRAEQRAEQTPT/wGvJMTjZzGiZgAAAABJRU5ErkJggg==', // for the light theme
      dark: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAInElEQVR42u2df4xcVRXH35vpLqtd0lpKYiwQDCgFQyHWHzECQme21aRoCkJADY0B/gCNTaStWozRtkDQP6rGaEr9w0Bi2iaagAGrBYqRH2okgCmUUmCJrdK41ZXuzs49P+4cfW/eNtPpm3Z2e9/u3PfONznJZn/NTO7n3fPj3ntuEKhUKpVKpVKpVCqVSqVSqVQqlUqlUqlUKpVKdXoitkuAeDMQ35Nim1vsnlmwexO7L7HofXwLiG9HttcC8SUG+YyaSCAiOpjTEZK92SCLp9YwyDWD/Bwg34dkP1VH7lMYpgQA+wxAmh0G4h8D2csUhPzPAKeaHZ5E4moNJdSRLs4McIIB8uNA9tLhYZ0RCglAYhgFkgZ5QEe9mAA0ZwPiF5HtYo0PCgpAYu8A2c8pBMUFIDIGsneMjooCUFAA4kwBkNcVeiYoOABNCMjeUVgIFIDYCIhXFhICBeCY/RfIflABKLAB8l8BuF8BKDIExN8rlCvI8VrAdM0A2Ut0Bii2K3hMxsd1Bih2ashXKgBTLq/ydiDeMQ3b2WJpP98eG/IjQPyCQa7PAAS//WcRYgFXLgCQX52J9xsFaEj87v9H7CsBeUeUw2dYKl6sAPQYAO0CtBcD8u6MMoL7c58R+A5A/BmQQyD+hkG2jiF4q45c1higxwGYdA1AvNo1BEj2IzoDeABACwQbHLuBb+sM0B0A+3rh80wYLAHyHocA7M51HJAXF3B8YMiXOXQF/zaU4zggjwDErgD5N44+V6MOdK4C4BEAyee6wZUbILZXKwCeAQBkF7hyA0j8pdwCQDkFIHEDrzsKBNfoDOAZAHuaKeEfHAHwTQXAMwCaboB/7wiADQqAjy6A+BlHAKxXAPwDIDTI/3ADgP2KAuBfGniew/WAGxUA79JAvtPV7iBi+3EFwK9KYAjIf3H0uaJawgIFwKe1ALKfcbhB9C2UHHcYyRsAwHYuIL/mcEl4h64GegLABEi0M+iXjvcD3BnkWXkBwCCWou5gjreEWSR7oQLQ63sC2c4H5F9lsDH0eTEm3x3GfF4MMkhlIPtFQD6U0a7gNUHeNRszgAwFgSwNArk8COSG7sq6IzISf10HHgDijwLyd12t9nWwGhIvVAAcASBXB4FUy++XavluqZR2SSXcK9XSXqmWH5VqeZ1Uyos6xdp1pDOA7C4gPgjIMEPnA7dKMU4GZQ+AVEqDUi39RCohyrJAYquEx1u1ZGR53w9ked9Ah8reFRmeAmo3AOILgiIoawBkqHy2VMIXZFkoHQc/ttIkCM/Kiv73tP+fl1+OV/c2ztDT/6PC9AjIEgBZVu6TSvh0c+DDDgOfYiv6d8vqC8opQV8fED+X8eAfRrILgqIoKwAknvrDr5/8qe9sjVsuWi979qSVeS+MTiJn2CHkpqBIyioNlGpfv1TCt6cNwM3nGxw/urRDPLA6o6d/e13qoQLgBIDwmmODfyoAWn9v0l0MzRF86el9SHYwLS3MoOS7H5DnB0VTZgBUwrVdP/3tACRBIT68Nerk+UBaQGaQo+rfsKvTP0C8OCiiMDsA7u8egHQI6KF7G0m7lus6QOAiNRw3ZK8MiqoMAfhOVy7ghOl/8vdLQju3NJL/fwSJz013BXbTaQ0+crXgvYKzigFKNx43wN0OfAsA+Oyj3OKjnwC2J6aGTH2A/KdpvN8RIHtF4VvGZwbAUHmhVErmBACWdQFA9POV8xrm6DuN9u3ZHVzBBwzy0Sm811cMFrAt7IwCENf+Sz/vasDbM4DI//90bSOtRIvEnVLDL3fZ/u1BYD5TR941AJRSCVze914ZmjMyNQCCqAYg5j9HGp2fXprb/lq1Wpwa7jwJoIcM2evlsN4SMnOl4CAI7IbPXi/Xzm8cq/WfFIZQGqsWCrz6/Kle62dprgDInmXa9gYAcg2Ivw9k5+loz8Zi0NhYQH98eFvj1iUi1XI6BMn37G2XC7yxt9HlJQ+r0iHgoWgrF0Tt35G3INlFw3o30OwBkARpg6ZW20+PbBX71U+KrBhIcv+SyKffJXbNVUKP/UJMvT6V1zyCbM9JSw2R7TV1oDP1UqhZrASmTM+fOFa0GTvaMH8/0IBDb4gZHzutCyHHDJZ0FHt8Bmip32/KYPVunT7pHgAQaQLjos2f3ff35w/rSHoAQPP1+CKDPOZ4GfcVYjtXR9MDAJLePbdl4Aq2qivwAIDYFUxMhBkc5IiqfKt0RD0AIHEFC437Ax0jQHyOjqoHACSvPeS6u3eUGgKRpoY+AJCkhlsyiAfWazzgAQBJlXAAML4HyPHBDrtUR7c7Xzzrh0OB+EPRWTzHrmBfHUhTQx8ASFzBmgxcwTZ1BT3uAiZVr1PU4GGX89QQ+TodZQ8ASGaj9xnkf7lODQ1qatjTLuC4eAB5VfTkOnYFjxvU1NALAEZH41LxtgzigbUaD3gAQDILDALyfterhkZXDXs7BmiD4GPGcTeQODVETQ29AGB4eDhKDe927wrsAwcPHtSB73UA4tQQcQ6gm1s/dNXQQwCaVUJ7vkEedQzBEZNy1lAB6EEAosjdIH8hg9TwiTpgWQHw4O7gpFT8YBarhgcOHFAAfOgUCsTzAPnNDDaULlUAPGkVC2Svct0rsLlqyIMKgAcAJK5gs24oLVAQ2K4Jg/0ZnC2IzxrqDOBJt3AgO6WGEN2uGiLyIgXAk3bxgHxrBn0Cf0fWltQF+ABA83qYX2cQD9xVqHgAvb4wgs8GcnM7aGtqiEXaUOqrC2ipD6zI4GzBPkAaVAA8ACBJDX+YxYbSt/XCCD8ujZoAis4W/C2DVcPP5z4eyMu1cUB2iUGuu141BOLzFAAPAEhcwdcySA2fqgHNyS8AbC9F4o0Qm92IZKOvN03RNmMPXLFmjAmR+K7o/STW9j5t15+n9e+R7cWBSqVSqVQqlUqlUqlUKpVKpVKpVCqVSqVSqVSnp/8BfSBouW0yMBUAAAAASUVORK5CYII='     // for the dark theme
    }
  };


// ==== ClientCore ====

  // Client core: state, i18n (English only), API transport (google.script.run or local preview), DOM helpers and
  // shared components. All external text is rendered with textContent — never innerHTML.
  (function () {
    'use strict';
    var DICT = (window.RR_I18N && window.RR_I18N.en) || {};
    var S = { lang: 'en', dir: 'ltr', theme: 'light', bootstrap: null, route: 'dashboard', params: {}, hash: '' };
    var NAV = [
      { section: 'nav.section.main' },
      { route: 'dashboard', key: 'nav.dashboard', icon: 'dashboard' },
      { route: 'graph', key: 'nav.graph', icon: 'graph' },
      { route: 'feed', key: 'nav.feed', icon: 'feed' },
      { route: 'explorer', key: 'nav.explorer', icon: 'explorer' },
      { route: 'library', key: 'nav.library', icon: 'library' },
      { section: 'nav.section.manage' },
      { route: 'projects', key: 'nav.projects', icon: 'projects' },
      { route: 'following', key: 'nav.following', icon: 'following' },
      { route: 'sources', key: 'nav.sources', icon: 'sources' },
      { route: 'monitor', key: 'nav.monitor', icon: 'monitor' },
      { route: 'settings', key: 'nav.settings', icon: 'settings' }
    ];
    var BOTTOM = ['dashboard', 'graph', 'feed', 'explorer', 'library']; // phones: the Reading section as bottom tabs
    // Line icons (24×24, stroked) built with createElementNS — never HTML strings.
    var SVGNS = 'http://www.w3.org/2000/svg';
    var ICON_PATHS = {
      dashboard: ['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
      graph: ['M6 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M18 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M9 21.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M8.4 5.7l7.2.9', 'M7.6 17l8.2-7.8'],
      feed: ['M4 6h16', 'M4 12h16', 'M4 18h10'],
      explorer: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M16.5 16.5L21 21'],
      library: ['M6 3h12v18l-6-4-6 4z'],
      projects: ['M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17z', 'M13.5 8.5l3 3'],
      following: ['M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z'],
      sources: ['M7 4v13', 'M4 14l3 3 3-3', 'M17 20V7', 'M14 10l3-3 3 3'],
      monitor: ['M3 12h4l3-7 4 14 3-7h4'],
      settings: ['M4 7h10', 'M18 7h2', 'M14 4v6', 'M4 17h4', 'M12 17h8', 'M8 14v6'],
      menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
      sun: ['M12 5V3', 'M12 21v-2', 'M5 12H3', 'M21 12h-2', 'M6 6L4.5 4.5', 'M19.5 19.5L18 18', 'M6 18l-1.5 1.5', 'M19.5 4.5L18 6', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
      moon: ['M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z'],
      download: ['M12 4v12', 'M7 11l5 5 5-5', 'M5 20h14'],
      signout: ['M10 5H5v14h5', 'M14 8l4 4-4 4', 'M18 12H9'],
      close: ['M6 6l12 12', 'M18 6L6 18'],
      refresh: ['M20 12a8 8 0 1 1-2.3-5.7', 'M20 4v5h-5']
    };
    function icon(name) {
      var svg = document.createElementNS(SVGNS, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', '20'); svg.setAttribute('height', '20'); svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.8'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      (ICON_PATHS[name] || []).forEach(function (d) { var p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', d); svg.appendChild(p); });
      return svg;
    }
    // The brand mark (generated by tools/make_brand.js): dark R in the light theme, light R in the dark one.
    function brandMark(size) {
      var src = window.RR_BRAND && window.RR_BRAND.logo ? window.RR_BRAND.logo[S.theme === 'dark' ? 'dark' : 'light'] : '';
      return h('img', { class: 'brand-mark', src: src, alt: '', width: size, height: size });
    }

    // ------------------------------------------------------------ i18n
    function t(key, params) {
      var s = DICT[key] !== undefined ? DICT[key] : key;
      if (params) Object.keys(params).forEach(function (k) { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), params[k]); });
      return s;
    }
    // Preferences survive reloads when storage is available; the Apps Script sandbox may deny it (then in-memory).
    var memStore = {};
    function storeGet(key) { try { var v = localStorage.getItem(key); return v === null ? (key in memStore ? memStore[key] : null) : v; } catch (e) { return key in memStore ? memStore[key] : null; } }
    // Returns false when storage is denied (the value then lives in memory for this page only).
    function storeSet(key, value) { memStore[key] = value; try { localStorage.setItem(key, value); return true; } catch (e) { return false; } }
    function applyTheme(theme, persist) {
      S.theme = theme === 'dark' ? 'dark' : 'light';
      document.body.className = 'theme-' + S.theme;
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = S.theme === 'dark' ? '#131518' : '#ffffff'; // browser/UI chrome of the installed app
      if (persist !== false) storeSet('rr_theme', S.theme);
    }

    // ------------------------------------------------------------ API transport
    function errFrom(message) {
      var msg = String(message || '');
      var code = msg.split('::')[0].trim();
      var e = new Error(msg);
      e.code = code;
      return e;
    }
    // One server round trip (google.script.run, the JSON backend of the installable app, or the local preview).
    function callServer(name, args) {
      return new Promise(function (resolve, reject) {
        if (window.RR_PREVIEW) {
          fetch('/api/' + name, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(args) })
            .then(function (r) { return r.json(); })
            .then(function (j) { if (j && j.__error) reject(errFrom(j.__error)); else resolve(j && typeof j === 'object' && 'ok' in j && 'data' in j ? j.data : j); })
            .catch(function () { reject(errFrom('network::')); });
          return;
        }
        if (window.RR_APP && window.RR.Pwa) { window.RR.Pwa.api(name, args).then(resolve, reject); return; } // installable app (static build) → JSON backend
        if (!(window.google && google.script && google.script.run)) { reject(errFrom('network::')); return; }
        var runner = google.script.run.withSuccessHandler(resolve).withFailureHandler(function (e) { reject(errFrom(e && e.message ? e.message : e)); });
        runner['api_' + name].apply(null, args);
      });
    }
    // ------------------------------------------------------------ read cache (stale-while-revalidate)
    // A server round trip costs 1–4 s on Apps Script, and every page used to wait for one. Read answers are
    // kept here — in memory, and across reloads where storage is available — and served at once: the page
    // renders immediately, the network refreshes the entry in the background, and the view re-renders only
    // when the fresh answer differs and the user is not typing in it. Any successful write drops the whole
    // cache, so nothing the app changed is ever shown stale; entries younger than FRESH_MS skip the network.
    var READS = { getBootstrap: 1, getDashboard: 1, getTopicGraph: 1, getTrends: 1, queryArticles: 1, getArticle: 1, listProjects: 1, listClusters: 1, listKeywords: 1, listFollowing: 1, listSources: 1, getMonitor: 1, listLogs: 1, listSettings: 1, setupStatus: 1, exportJson: 1, exportCsv: 1, exportBibtex: 1, exportMarkdown: 1 };
    var FRESH_MS = 45000, MEMO_MAX = 80, PERSIST_KEY = 'rr.cache.v1', PERSIST_MAX_BYTES = 1500000;
    var PERSIST = { getBootstrap: 1, getDashboard: 1, getArticle: 16, queryArticles: 6 }; // entries kept across reloads, per API
    var memo = new Map(), inflight = new Map(), subs = new Map(), gen = 0, persistTimer = null;
    var storageOk = storeSet('rr.probe', '1'); // storage denied (Apps Script sandbox, private mode)? → memory only
    function cacheKey(name, args) { return name + ':' + JSON.stringify(args); }
    function argsOf(list) { return Array.prototype.slice.call(list, 1); }
    function storeValue(key, value) {
      memo.delete(key); memo.set(key, { at: Date.now(), value: value });
      while (memo.size > MEMO_MAX) memo.delete(memo.keys().next().value);
      schedulePersist();
    }
    function schedulePersist() { if (!storageOk || persistTimer) return; persistTimer = setTimeout(persistNow, 400); }
    function persistNow() {
      persistTimer = null;
      var out = {}, size = 0, counts = {}, keys = Array.from(memo.keys());
      keys.reverse(); // newest first
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i], name = k.slice(0, k.indexOf(':')), entry = memo.get(k), json;
        if (!PERSIST[name] || (counts[name] || 0) >= PERSIST[name]) continue;
        try { json = JSON.stringify(entry.value); } catch (e) { continue; }
        if (json.length > 250000 || size + json.length > PERSIST_MAX_BYTES) continue;
        counts[name] = (counts[name] || 0) + 1; size += json.length; out[k] = { at: entry.at, v: entry.value };
      }
      try { storeSet(PERSIST_KEY, JSON.stringify(out)); } catch (e) { /* quota or sandbox: memory only */ }
    }
    (function loadPersisted() {
      if (!storageOk) return;
      var raw = storeGet(PERSIST_KEY);
      if (!raw) return;
      try { var o = JSON.parse(raw); Object.keys(o).forEach(function (k) { memo.set(k, { at: 0, value: o[k].v }); }); } // at = 0: always revalidated on first use after a reload
      catch (e) { storeSet(PERSIST_KEY, ''); }
    })();
    function cacheClear() { gen++; memo.clear(); subs.clear(); if (storageOk) storeSet(PERSIST_KEY, ''); }
    function notify(key, value) { var list = subs.get(key); if (!list) return; subs.delete(key); list.forEach(function (cb) { try { cb(value); } catch (e) { console.error('[RR] cache update', e); } }); }
    // Fetches and stores the answer; identical requests share one round trip. A write during the flight invalidates it.
    function fetchAndStore(name, args, key) {
      if (inflight.has(key)) return inflight.get(key);
      var g = gen;
      var p = callServer(name, args).then(function (v) { inflight.delete(key); if (g === gen) storeValue(key, v); return v; }, function (e) { inflight.delete(key); throw e; });
      inflight.set(key, p);
      p.catch(function () { /* reported by whoever consumes the promise; a prefetch consumes nothing */ });
      return p;
    }
    function revalidate(name, args, key, entry) {
      if (entry.refreshing) return;
      entry.refreshing = true;
      var g = gen;
      callServer(name, args).then(function (v) { if (g !== gen) return; storeValue(key, v); notify(key, v); }, function () { /* offline or error: keep the stale entry; the next visit retries */ })
        .then(function () { var e = memo.get(key); if (e) e.refreshing = false; });
    }
    function withMeta(p, name, args, key, fromCache) {
      p.key = key; p.fromCache = fromCache;
      p.updated = function (cb) { if (!subs.has(key)) subs.set(key, []); subs.get(key).push(cb); return p; }; // called with the fresh answer of a background refresh
      p.refetch = function () { return fresh.apply(null, [name].concat(args)); };
      return p;
    }
    function API(name) {
      var args = argsOf(arguments), key = cacheKey(name, args);
      if (!READS[name]) return callServer(name, args).then(function (v) { cacheClear(); return v; }); // a write: nothing cached may predate it
      var hit = memo.get(key);
      if (hit) {
        memo.delete(key); memo.set(key, hit); // least recently used leaves first
        if (Date.now() - hit.at > FRESH_MS) revalidate(name, args, key, hit);
        return withMeta(Promise.resolve(hit.value), name, args, key, true);
      }
      return withMeta(fetchAndStore(name, args, key), name, args, key, false);
    }
    // The network answer, replacing whatever was cached (explicit refreshes, Retry).
    function fresh(name) {
      var args = argsOf(arguments), key = cacheKey(name, args);
      return callServer(name, args).then(function (v) { if (READS[name]) storeValue(key, v); return v; });
    }
    // Warms the cache for a page the user is about to open (hover / press on a link). Never rejects to the caller.
    function prefetch(name) {
      if (!READS[name]) return Promise.resolve(null);
      var args = argsOf(arguments), key = cacheKey(name, args), hit = memo.get(key);
      if (hit && Date.now() - hit.at <= FRESH_MS) return Promise.resolve(hit.value);
      return fetchAndStore(name, args, key).catch(function () { return null; });
    }
    function cached(name) { var e = memo.get(cacheKey(name, argsOf(arguments))); return e ? e.value : undefined; }
    function errorMessage(e) {
      var code = e && e.code ? e.code : 'INTERNAL';
      var key = 'err.' + code;
      var localized = t(key);
      if (localized !== key) return localized;
      var detail = String(e && e.message ? e.message : e).split('::').slice(1).join('::');
      return t('common.error') + (detail ? ' — ' + detail : '');
    }
    function showErr(e) { toast(errorMessage(e), 'err'); }

    // ------------------------------------------------------------ DOM helpers
    function append(el, c) {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
      el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    function h(tag, attrs) {
      var el = document.createElement(tag);
      attrs = attrs || {};
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'on' && typeof v === 'object') Object.keys(v).forEach(function (ev) { el.addEventListener(ev, v[ev]); });
        // onclick/onchange/… given as functions become real listeners; the Apps Script sandbox blocks inline handlers
        else if (/^on[a-z]+$/.test(k) && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (/^on[a-z]+$/.test(k)) throw new Error('h(): ' + k + ' must be a function');
        else if (k === 'dataset') Object.keys(v).forEach(function (d) { el.dataset[d] = v[d]; });
        else if (k === 'value') el.value = v;
        else if (k === 'checked') el.checked = !!v;
        else if (k === 'disabled') el.disabled = !!v;
        else if (k === 'dir') el.dir = v;
        else el.setAttribute(k, v === true ? '' : v);
      });
      for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
      return el;
    }
    function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
    function field(labelText, inputEl, extra) {
      var id = 'f_' + Math.random().toString(36).slice(2, 8);
      if (inputEl && inputEl.id === '') inputEl.id = id;
      return h('div', { class: 'field' }, h('label', { for: inputEl ? inputEl.id : '' }, labelText), inputEl, extra || null);
    }
    function select(options, value, onchange) {
      var sel = h('select', { class: 'input' });
      options.forEach(function (o) { var v = typeof o === 'object' ? o.value : o, l = typeof o === 'object' ? o.label : o; sel.appendChild(h('option', { value: v }, l)); });
      sel.value = value === undefined || value === null ? '' : value;
      if (onchange) sel.addEventListener('change', function () { onchange(sel.value); });
      return sel;
    }
    function input(type, value, attrs) { var el = h('input', Object.assign({ type: type || 'text', class: 'input' }, attrs || {})); if (value !== undefined && value !== null) el.value = value; return el; }

    // ------------------------------------------------------------ components
    function toast(msg, type, ms) {
      var root = document.getElementById('toastRoot');
      if (!root) return;
      var el = h('div', { class: 'toast ' + (type || '') }, msg);
      root.appendChild(el);
      setTimeout(function () { el.remove(); }, ms || (type === 'err' ? 7000 : 4000));
    }
    function modal(opts) {
      var root = document.getElementById('modalRoot');
      var body = h('div', { class: 'body' }, opts.body || null);
      var foot = h('div', { class: 'foot' }, (opts.actions || []).map(function (a) { return h('button', { class: 'btn ' + (a.cls || 'secondary'), onclick: a.onclick }, a.label); }), h('button', { class: 'btn secondary', onclick: close }, t('common.close')));
      var box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' }, h('div', { class: 'head' }, h('span', null, opts.title || ''), h('button', { class: 'icon-btn', onclick: close, 'aria-label': t('common.close') }, '×')), body, foot);
      var back = h('div', { class: 'modal-back', onclick: function (e) { if (e.target === back) close(); } }, box);
      root.appendChild(back);
      function close() { back.remove(); if (opts.onclose) opts.onclose(); }
      setTimeout(function () { var f = box.querySelector('input, select, textarea, button.btn'); if (f) f.focus(); }, 30);
      return { close: close, body: body, foot: foot, box: box };
    }
    function confirmDialog(msg) {
      return new Promise(function (resolve) {
        modal({ title: t('common.confirm'), body: h('p', null, msg), actions: [{ label: t('common.yes'), cls: 'danger', onclick: function () { resolve(true); } }], onclose: function () { resolve(false); } });
      });
    }
    function pager(total, page, size, onPage) {
      var pages = Math.max(1, Math.ceil(total / size));
      if (total <= size) return h('div', { class: 'pager' }, h('span', { class: 'muted small' }, t('common.results', { n: total })));
      return h('div', { class: 'pager' },
        h('button', { class: 'btn secondary small', disabled: page <= 1, onclick: function () { onPage(page - 1); } }, '‹'),
        h('span', null, t('common.page') + ' ' + page + ' ' + t('common.of') + ' ' + pages + ' · ' + t('common.results', { n: total })),
        h('button', { class: 'btn secondary small', disabled: page >= pages, onclick: function () { onPage(page + 1); } }, '›'));
    }
    function chip(text, cls, title) { return h('span', { class: 'chip ' + (cls || ''), title: title || '' }, text); }
    function stateBlock(kind, message, retry) {
      if (kind === 'loading') return h('div', { class: 'card' }, h('div', { class: 'skeleton', style: 'width:40%' }), h('div', { class: 'skeleton', style: 'width:90%' }), h('div', { class: 'skeleton', style: 'width:70%' }), h('div', { class: 'skeleton', style: 'width:85%' }));
      if (kind === 'error') return h('div', { class: 'card state' }, brandMark(44), h('div', { class: 'big' }, t('common.error')), h('p', null, message || ''), retry ? h('button', { class: 'btn', onclick: retry }, t('common.retry')) : null);
      return h('div', { class: 'card state' }, brandMark(44), h('div', { class: 'big' }, t('common.empty')), h('p', null, message || ''));
    }
    function emptyBlock(message) { return h('div', { class: 'card state' }, h('p', null, message || t('common.empty'))); }

    // ------------------------------------------------------------ formatting
    function fmtDate(iso, withTime) {
      if (!iso) return t('art.no_date');
      var d = new Date(iso);
      if (isNaN(d)) return String(iso);
      var loc = 'en-GB';
      try { return withTime ? d.toLocaleString(loc, { dateStyle: 'medium', timeStyle: 'short' }) : d.toLocaleDateString(loc, { dateStyle: 'medium' }); } catch (e) { return iso.slice(0, 10); }
    }
    function num(n) { return (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US'); }
    // JSON column → array (accepts arrays, JSON strings and "; "-separated text).
    function arr(v) {
      if (Array.isArray(v)) return v;
      if (v === null || v === undefined || v === '') return [];
      if (typeof v !== 'string') return [v];
      var p = null; try { p = JSON.parse(v); } catch (e) { p = null; }
      if (Array.isArray(p)) return p;
      return v.split(';').map(function (x) { return x.trim(); }).filter(Boolean);
    }
    function score(n) { return (n === null || n === undefined) ? '—' : (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, ''); }
    // Downloads inside the Apps Script iframe are not guaranteed (the sandbox may block them), so the
    // anchor targets a new tab (escapes the sandbox) and an in-page copy dialog is always offered.
    // In the installable app (top-level page) the download itself is reliable, so only a toast is shown.
    function download(filename, content, mime) {
      var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      try { var a = h('a', { href: url, target: '_blank', rel: 'noopener', download: filename }); document.body.appendChild(a); a.click(); a.remove(); } catch (e) { /* dialog below is the fallback */ }
      if (window.RR_APP && window.RR_APP.backendUrl) { toast(t('pwa.downloaded', { name: filename }), 'ok'); setTimeout(function () { URL.revokeObjectURL(url); }, 120000); return; }
      var ta = h('textarea', { class: 'input mono', readonly: true, style: 'min-height:220px;direction:ltr;text-align:left;white-space:pre' });
      ta.value = content;
      modal({ title: filename, body: h('div', { class: 'col' }, h('p', { class: 'small muted' }, t('common.export_fallback')), ta),
        actions: [{ label: t('common.copy_all'), cls: '', onclick: function () { ta.select(); copyText(content); } }] });
      setTimeout(function () { URL.revokeObjectURL(url); }, 120000);
    }
    function safeUrl(u) { return typeof u === 'string' && /^https:\/\//i.test(u) ? u : ''; }
    function link(url, label, cls) { var u = safeUrl(url); return u ? h('a', { href: u, target: '_blank', rel: 'noopener noreferrer', class: cls || '' }, label || u) : h('span', { class: 'muted' }, label || '—'); }
    function copyText(text) {
      try {
        var p = navigator.clipboard.writeText(text);
        if (p && p.catch) p.catch(function () { fallbackCopy(text); }); else toast(t('common.copied'), 'ok');
      } catch (e) { fallbackCopy(text); }
    }
    function fallbackCopy(text) {
      try { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); toast(t('common.copied'), 'ok'); }
      catch (e) { toast(text); }
    }

    // status helpers (text + icon; colour is never the only carrier of meaning)
    function healthChip(hh) {
      var map = { unknown: '?', ok: '✓', warning: '!', error: '✕', needs_setup: '⚙', disabled: '○' };
      var cls = { ok: 'ok', warning: 'warn', error: 'err', needs_setup: 'warn', unknown: 'info' };
      return chip((map[hh] || '?') + ' ' + t('src.health_' + hh), cls[hh] || '');
    }
    function outcomeLabel(o) { return (t('dash.run_outcome_' + o) !== 'dash.run_outcome_' + o) ? t('dash.run_outcome_' + o) : o; }
    function jobStatusChip(st) { var map = { queued: '', running: 'info', retry_wait: 'warn', done: 'ok', skipped: '', failed: 'err', manual_review: 'warn' }; return chip(t('mon.job_status_' + st), map[st] || ''); }

    // ------------------------------------------------------------ navigation
    function parseHash() {
      var raw = (location.hash || '#/dashboard').replace(/^#\/?/, '');
      var parts = raw.split('/').filter(Boolean);
      S.route = parts[0] || 'dashboard';
      S.params = parts.slice(1);
    }
    // Sets the in-page route. Must be used for internal navigation: inside the Apps Script iframe every
    // link inherits <base target="_top">, so a plain "#/x" link would only change the top window's fragment.
    function go(route) {
      var target = '#/' + String(route).replace(/^#\/?/, '');
      if (location.hash === target) return;
      location.hash = target;
    }
    function navItems() { return NAV; }
    function renderNav() {
      var side = document.getElementById('sidebar');
      if (!side) return;
      clear(side);
      side.appendChild(h('div', { class: 'brand' }, brandMark(36), h('div', null, h('div', { class: 'brand-name' }, t('app.name')), h('div', { class: 'brand-sub' }, t('app.tagline')))));
      var nav = h('nav', { class: 'nav' });
      NAV.forEach(function (item) {
        if (item.section) { nav.appendChild(h('div', { class: 'section' }, t(item.section))); return; }
        nav.appendChild(h('a', { href: '#/' + item.route, class: S.route === item.route ? 'active' : '' }, h('span', { class: 'icon' }, icon(item.icon)), h('span', null, t(item.key))));
      });
      side.appendChild(nav);
      side.appendChild(h('div', { class: 'foot' }, t('nav.version') + ' ' + (S.bootstrap ? S.bootstrap.version : '') + ' · ' + (S.bootstrap ? S.bootstrap.schema_version : '')));
    }
    function renderTopbar() {
      var title = document.getElementById('topbarTitle');
      var cur = NAV.filter(function (n) { return n.route === S.route; })[0];
      if (title) title.textContent = cur ? t(cur.key) : t('app.name');
      var dot = document.getElementById('engineDot');
      if (dot && S.bootstrap) {
        var sc = S.bootstrap.scheduler || {};
        var cls = sc.paused ? 'warn' : (sc.schedule_enabled && sc.active ? 'ok' : 'warn');
        dot.className = 'engine-dot ' + cls;
        dot.title = t('mon.engine_state') + ': ' + (sc.paused ? t('mon.paused') : (sc.active ? t('mon.trigger_active') : t('mon.no_trigger')));
      }
    }
    // Explicit refresh (pull-to-refresh, after "Run now"): everything cached is dropped, then the bootstrap
    // is fetched; the route that follows reads fresh answers.
    function refreshBootstrap() { cacheClear(); return fresh('getBootstrap').then(function (b) { S.bootstrap = b; renderTopbar(); renderNav(); return b; }); }
    // Invalidates everything rendered into `root` so far (a late answer of the previous page is ignored).
    function bump(root) { root._rrToken = (root._rrToken || 0) + 1; return root._rrToken; }
    // The position the previous visit of this hash was left at (set by route(), consumed once rendered).
    function settleScroll() { if (S.scrollTarget === null || S.scrollTarget === undefined) return; var y = S.scrollTarget; S.scrollTarget = null; try { window.scrollTo(0, y); } catch (e) { window.scrollTo(0, y); } }
    // Skeleton → data → render, with the shared cache semantics: a cached answer renders at once, a
    // background refresh re-renders when the data changed and the user is not working in the view (a
    // focused field, or any field they changed since the render — unsaved edits are never wiped).
    function loadOrFail(root, promise, render) {
      var token = bump(root), last = null, dirty = false;
      var mark = function () { dirty = true; };
      if (root._rrDirtyOff) root._rrDirtyOff();
      root.addEventListener('input', mark); root.addEventListener('change', mark);
      root._rrDirtyOff = function () { root.removeEventListener('input', mark); root.removeEventListener('change', mark); root._rrDirtyOff = null; };
      clear(root).appendChild(stateBlock('loading'));
      var current = function () { return root._rrToken === token && document.body.contains(root); };
      var draw = function (data) { last = data; clear(root); try { render(data); } catch (e) { clear(root).appendChild(stateBlock('error', String(e && e.message || e))); } settleScroll(); };
      promise.then(function (data) { if (current()) draw(data); })
        .catch(function (e) { if (current()) clear(root).appendChild(stateBlock('error', errorMessage(e), function () { loadOrFail(root, promise.refetch ? promise.refetch() : promise, render); })); });
      if (promise.updated) promise.updated(function (data) {
        if (!current() || dirty) return;
        var a = document.activeElement;
        if (a && a !== document.body && root.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return; // the user is working here: keep it as it is
        if (last !== null && JSON.stringify(data) === JSON.stringify(last)) return;
        draw(data);
      });
    }

    window.RR = {
      S: S, t: t, API: API, fresh: fresh, prefetch: prefetch, cached: cached, cacheClear: cacheClear, errFrom: errFrom, showErr: showErr, errorMessage: errorMessage, h: h, clear: clear, field: field, select: select, input: input, toast: toast, modal: modal, confirm: confirmDialog,
      pager: pager, chip: chip, state: stateBlock, empty: emptyBlock, fmtDate: fmtDate, num: num, arr: arr, score: score, download: download, link: link, safeUrl: safeUrl, copyText: copyText,
      healthChip: healthChip, outcomeLabel: outcomeLabel, jobStatusChip: jobStatusChip, parseHash: parseHash, go: go, renderNav: renderNav, renderTopbar: renderTopbar,
      applyTheme: applyTheme, refreshBootstrap: refreshBootstrap, BOTTOM: BOTTOM, storeGet: storeGet, storeSet: storeSet, icon: icon, brandMark: brandMark,
      loadOrFail: loadOrFail, bump: bump, settleScroll: settleScroll
    };
  })();


// ==== PwaClient ====

  // Installable app (PWA) shell: Google sign-in → server session, the JSON backend transport, the
  // sign-in view, sign-out, the install button and the service-worker registration. Only the static
  // build loads it (tools/build-pwa.js → dist-pwa/app.js) together with config.js (window.RR_APP); inside
  // Apps Script the UI keeps using google.script.run. All text is rendered with textContent.
  (function () {
    'use strict';
    var R = window.RR, APP = window.RR_APP;
    if (!R || !APP) return;
    var SESSION_KEY = 'rr.session', EMAIL_KEY = 'rr.session.email';
    var P = { token: R.storeGet(SESSION_KEY) || '', email: R.storeGet(EMAIL_KEY) || '', pending: null, deferred: null, signin: false, tries: 0 };
    var errFrom = R.errFrom;
    var noop = function () { /* ignore */ };

    function standalone() { try { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (e) { return false; } }
    function ios() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }

    // ------------------------------------------------------------ transport (one JSON envelope per call)
    function raw(body) {
      if (!APP.backendUrl) return Promise.reject(errFrom('SETUP::' + R.t('pwa.setup_backend')));
      return fetch(APP.backendUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }) // simple request: no preflight
        .then(function (r) { return r.text(); })
        .then(function (text) {
          var j = null; try { j = JSON.parse(text); } catch (e) { j = null; }
          if (!j || typeof j !== 'object') throw errFrom('SETUP::' + R.t('pwa.setup_not_json'));
          return j;
        })
        .catch(function (e) { if (e && e.code) throw e; throw errFrom('network::'); });
    }
    function api(name, args) {
      return raw({ sessionToken: P.token, action: name, args: args }).then(function (j) {
        if (j && j.error === 'unauthorized') {
          // The stored session is dead (revoked or expired): sign in again; the app then reloads.
          clearSession();
          showSignIn(R.t('pwa.session_expired'));
          throw errFrom('UNAUTHENTICATED::');
        }
        if (!j || j.ok !== true) throw errFrom(j && j.message ? String(j.message) : 'INTERNAL::');
        return j.result;
      });
    }

    // ------------------------------------------------------------ session
    function clearSession() {
      P.token = ''; P.email = '';
      R.storeSet(SESSION_KEY, ''); R.storeSet(EMAIL_KEY, '');
      if (R.cacheClear) R.cacheClear(); // cached answers belong to the session that is ending
      try { if (window.google && window.google.accounts && window.google.accounts.id) window.google.accounts.id.disableAutoSelect(); } catch (e) { /* ignore */ }
    }
    function ready() { return P.token ? Promise.resolve(P.token) : requireSession(); }
    function requireSession() {
      showSignIn();
      return new Promise(function (resolve) { P.pending = { resolve: resolve }; });
    }
    function onCredential(resp) {
      var idToken = resp && resp.credential;
      if (!idToken) return;
      setStatus(R.t('pwa.verifying'));
      raw({ action: 'session', idToken: idToken }).then(function (j) {
        if (!j || !j.ok || !j.sessionToken) {
          var denied = j && j.error === 'unauthorized', throttled = j && j.error === 'throttled';
          setStatus(throttled ? R.t('pwa.throttled') : (denied ? R.t('pwa.signin_denied') : R.errorMessage(errFrom('network::'))), !throttled);
          if (throttled && P.tries < 2) { P.tries++; setTimeout(function () { onCredential(resp); }, (j.retry_after || 12) * 1000); }
          return;
        }
        P.token = String(j.sessionToken); P.email = j.email || ''; P.tries = 0;
        R.storeSet(SESSION_KEY, P.token); R.storeSet(EMAIL_KEY, P.email);
        hideSignIn();
        var p = P.pending; P.pending = null;
        if (p) p.resolve(P.token); else location.reload(); // outside the boot gate (re-login): start clean
      }).catch(function (e) { setStatus(R.errorMessage(e), true); });
    }
    function signOut() {
      var token = P.token;
      clearSession();
      if (token && APP.backendUrl) {
        var body = JSON.stringify({ action: 'revoke', sessionToken: token });
        if (navigator.sendBeacon) { navigator.sendBeacon(APP.backendUrl, new Blob([body], { type: 'text/plain;charset=utf-8' })); setTimeout(function () { location.reload(); }, 200); return; }
        raw({ action: 'revoke', sessionToken: token }).catch(noop).then(function () { location.reload(); });
        return;
      }
      location.reload();
    }

    // ------------------------------------------------------------ sign-in view (an overlay: the views underneath stay untouched)
    function setStatus(text, isError) {
      var el = document.querySelector('#signinLayer .status');
      if (el) { el.textContent = text || ''; el.className = 'status' + (isError ? ' err' : ''); }
    }
    function showSignIn(message) {
      P.signin = true;
      var layer = document.getElementById('signinLayer');
      if (!layer) { layer = R.h('div', { class: 'signin-layer', id: 'signinLayer', role: 'dialog', 'aria-label': R.t('pwa.signin_title') }); document.body.appendChild(layer); }
      R.clear(layer);
      layer.appendChild(R.h('div', { class: 'signin card' },
        R.h('div', { class: 'signin-logo' }, R.brandMark(76)),
        R.h('h1', null, R.t('app.name')),
        R.h('p', { class: 'muted' }, R.t('pwa.signin_hint')),
        R.h('div', { class: 'gsi', id: 'gsiButton' }),
        R.h('div', { class: 'status', 'aria-live': 'polite' }, message || '')));
      if (!APP.backendUrl) { setStatus(R.t('pwa.setup_backend'), true); return; }
      if (!APP.googleClientId) { setStatus(R.t('pwa.setup_client'), true); return; }
      withGsi(function () {
        window.google.accounts.id.initialize({ client_id: APP.googleClientId, callback: onCredential, auto_select: true, use_fedcm_for_prompt: true });
        var el = document.getElementById('gsiButton');
        if (!el) return;
        R.clear(el);
        window.google.accounts.id.renderButton(el, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', locale: 'en', width: 300 });
        window.google.accounts.id.prompt(); // silent sign-in when a Google session is already open
      });
    }
    function hideSignIn() {
      P.signin = false;
      var layer = document.getElementById('signinLayer');
      if (layer) layer.remove();
    }
    function withGsi(cb) {
      if (window.google && window.google.accounts && window.google.accounts.id) { cb(); return; }
      if (APP.preview) { stubGsi(); cb(); return; } // local preview: no Google script, the config carries a fixture token
      window.__gsi = window.__gsi || []; window.__gsi.push(cb);
      if (document.getElementById('gsi-loader')) return;
      var s = R.h('script', { id: 'gsi-loader', src: 'https://accounts.google.com/gsi/client', async: true, defer: true });
      s.onload = function () { (window.__gsi || []).forEach(function (f) { f(); }); window.__gsi = []; };
      document.head.appendChild(s);
    }
    function stubGsi() {
      var init = null;
      window.google = window.google || {};
      window.google.accounts = { id: {
        initialize: function (o) { init = o; }, disableAutoSelect: function () { /* ignore */ }, prompt: function () { /* ignore */ },
        renderButton: function (el) { R.clear(el); el.appendChild(R.h('button', { class: 'btn', onclick: function () { init.callback({ credential: APP.previewIdToken }); } }, 'Sign in with Google (preview)')); }
      } };
    }

    // ------------------------------------------------------------ install + sign-out controls
    function decorate() {
      if (P.signin) return;
      var actions = document.querySelector('.topbar-actions');
      if (actions) {
        var old = actions.querySelector('.pwa-install');
        if (old) old.remove();
        if (!standalone()) actions.insertBefore(R.h('button', { class: 'icon-btn pwa-install', title: R.t('pwa.install'), 'aria-label': R.t('pwa.install'), onclick: startInstall }, R.icon('download')), actions.firstChild);
      }
      var foot = document.querySelector('.sidebar .foot');
      if (foot && !foot.querySelector('.pwa-signout')) {
        if (P.email) foot.appendChild(R.h('div', { class: 'pwa-who', title: P.email }, P.email));
        foot.appendChild(R.h('a', { class: 'pwa-signout', href: '#/signout', onclick: function (e) { e.preventDefault(); signOut(); } }, R.icon('signout'), R.t('pwa.signout')));
      }
    }
    function startInstall() {
      if (standalone()) return;
      if (P.deferred) {
        P.deferred.prompt();
        P.deferred.userChoice.then(function (c) { P.deferred = null; if (c && c.outcome === 'accepted') R.toast(R.t('pwa.installed'), 'ok'); });
        return;
      }
      R.toast(ios() ? R.t('pwa.install_hint_ios') : R.t('pwa.install_hint'));
    }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); P.deferred = e; });
    window.addEventListener('appinstalled', function () { P.deferred = null; R.toast(R.t('pwa.installed'), 'ok'); decorate(); });
    ['renderNav', 'renderTopbar'].forEach(function (k) { var orig = R[k]; R[k] = function () { var out = orig.apply(R, arguments); try { decorate(); } catch (e) { /* ignore */ } return out; }; });

    // ------------------------------------------------------------ app shell: the service worker caches the static files only (data is always network)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
      window.addEventListener('load', function () { navigator.serviceWorker.register('./sw.js').catch(noop); });
    }

    R.Pwa = { api: api, ready: ready, signOut: signOut, isStandalone: standalone, signinVisible: function () { return P.signin; }, session: P };
  })();


// ==== ViewsGraph ====

  // View: Topic Graph — topic clusters as nodes and their co-occurrence in feed articles as edges.
  // Dependency-free force layout on SVG: connected clusters are laid out in the central disc (springs
  // along connections, repulsion, a weak pull to their tier ring), clusters without connections sit
  // on an outer ring. Live: drag nodes (the layout re-relaxes while dragging), zoom/pan, click a node
  // or a connection for details.
  (function () {
    'use strict';
    var R = window.RR;
    var V = R.V = R.V || {};
    var t = R.t, h = R.h, clear = R.clear;
    var NS = 'http://www.w3.org/2000/svg';
    var W = 960, H = 620, PAD = 44;
    var TIER_RING = { core: 0.26, adjacent: 0.42, exploratory: 0.58 }, OUTER = 0.86, TIER_ORDER = { core: 0, adjacent: 1, exploratory: 2 };
    var G = { range: 'all' }, seq = 0;
    function svgEl(tag, attrs) { var e = document.createElementNS(NS, tag); Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; }
    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

    function degrees(nodes, edges) { var d = nodes.map(function () { return 0; }); edges.forEach(function (e) { d[e.a]++; d[e.b]++; }); return d; }
    // Starting positions: connected clusters on their tier ring, unconnected ones on the outer ring.
    function place(nodes, edges) {
      var deg = degrees(nodes, edges), Rr = Math.min(W, H) / 2, cx = W / 2, cy = H / 2;
      var isolated = [], connected = [], ringCount = {}, seen = {};
      nodes.forEach(function (n, i) { n.outer = !deg[i]; (n.outer ? isolated : connected).push(i); if (!n.outer) ringCount[n.tier] = (ringCount[n.tier] || 0) + 1; });
      isolated.sort(function (a, b) { return (TIER_ORDER[nodes[a].tier] - TIER_ORDER[nodes[b].tier]) || (nodes[a].id < nodes[b].id ? -1 : 1); });
      connected.forEach(function (i) {
        var tier = nodes[i].tier, k = seen[tier] = (seen[tier] === undefined ? 0 : seen[tier]); seen[tier]++;
        var ang = -Math.PI / 2 + TIER_ORDER[tier] * 0.9 + 2 * Math.PI * k / ringCount[tier];
        nodes[i].x = cx + Math.cos(ang) * Rr * TIER_RING[tier]; nodes[i].y = cy + Math.sin(ang) * Rr * TIER_RING[tier];
      });
      // offset by half a step so no node sits under the zoom controls
      isolated.forEach(function (i, k) { var ang = -Math.PI / 2 + Math.PI / isolated.length + 2 * Math.PI * k / isolated.length; nodes[i].x = cx + Math.cos(ang) * Rr * OUTER; nodes[i].y = cy + Math.sin(ang) * Rr * OUTER; });
    }
    // One layout step. `temp` scales the movement (cooling); fixed nodes (being dragged) do not move.
    function step(nodes, edges, temp) {
      var cx = W / 2, cy = H / 2, Rr = Math.min(W, H) / 2;
      var inner = nodes.filter(function (n) { return !n.outer; }).length;
      var k = Math.sqrt(Math.PI * Math.pow(Rr * 0.7, 2) / Math.max(1, inner)) * 0.9;
      var i, j, a, b, dx, dy, d, f;
      for (i = 0; i < nodes.length; i++) for (j = i + 1; j < nodes.length; j++) {
        a = nodes[i]; b = nodes[j];
        dx = a.x - b.x; dy = a.y - b.y; d = Math.sqrt(Math.max(1, dx * dx + dy * dy));
        f = Math.min(60, k * k / d) * 0.03;
        a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f;
      }
      edges.forEach(function (e) {
        a = nodes[e.a]; b = nodes[e.b];
        dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(Math.max(1, dx * dx + dy * dy));
        var rest = k * 0.95 * (1 - 0.4 * (e.strength || 0)) + a.r + b.r; // stronger connections pull closer
        f = (d - rest) * 0.05 * (0.6 + 2.2 * (e.strength || 0));
        a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f;
      });
      nodes.forEach(function (nd) {
        dx = nd.x - cx; dy = nd.y - cy; d = Math.sqrt(Math.max(1, dx * dx + dy * dy));
        f = (d - (nd.outer ? OUTER : (TIER_RING[nd.tier] || 0.42)) * Rr) * (nd.outer ? 0.05 : 0.09); // keeps the grouping visible
        nd.vx -= dx / d * f; nd.vy -= dy / d * f;
        nd.vx += (cx - nd.x) * (nd.outer ? 0.002 : 0.006); nd.vy += (cy - nd.y) * (nd.outer ? 0.002 : 0.006);
        nd.vx *= 0.8; nd.vy *= 0.8;
        if (nd.fixed) { nd.vx = 0; nd.vy = 0; return; }
        nd.x = clamp(nd.x + nd.vx * temp, PAD, W - PAD); nd.y = clamp(nd.y + nd.vy * temp, PAD, H - PAD);
      });
      // labels need room: push overlapping nodes apart (fixed nodes stay where they are)
      for (i = 0; i < nodes.length; i++) for (j = i + 1; j < nodes.length; j++) {
        a = nodes[i]; b = nodes[j];
        dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(Math.max(1, dx * dx + dy * dy));
        var min = a.r + b.r + 26, push = (min - d) * 0.5 * temp;
        if (push <= 0) continue;
        if (!a.fixed && !b.fixed) { a.x -= dx / d * push; a.y -= dy / d * push; b.x += dx / d * push; b.y += dy / d * push; }
        else if (a.fixed && !b.fixed) { b.x += dx / d * push * 2; b.y += dy / d * push * 2; }
        else if (!a.fixed && b.fixed) { a.x -= dx / d * push * 2; a.y -= dy / d * push * 2; }
      }
    }
    function settle(nodes, edges, iters, fromTemp) {
      for (var i = 0; i < iters; i++) step(nodes, edges, (fromTemp || 1) * (1 - i / iters) + 0.02);
    }

    V.graph = function (root) {
      clear(root);
      var seg = h('div', { class: 'seg', role: 'group', 'aria-label': t('graph.range_all') });
      var status = h('span', { class: 'small muted' });
      function rangeBtn(id, label) { var btn = h('button', { class: G.range === id ? 'active' : '', onclick: function () { G.range = id; seg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', b === btn); }); load(); } }, label); return btn; }
      seg.appendChild(rangeBtn('all', t('graph.range_all'))); seg.appendChild(rangeBtn('30d', t('graph.range_30d')));
      root.appendChild(h('div', { class: 'toolbar' }, h('h1', { style: 'margin:0;font-size:20px' }, t('graph.title')), h('span', { class: 'spacer' }), seg,
        h('button', { class: 'btn secondary small', onclick: function () { load(true); } }, t('graph.refresh'))));
      root.appendChild(h('p', { class: 'muted small', style: 'margin:0 0 10px' }, t('graph.subtitle')));
      var body = h('div', { class: 'graph-layout' });
      var stage = h('div', { class: 'card graph-stage' });
      var panel = h('div', { class: 'card graph-panel' });
      body.appendChild(stage); body.appendChild(panel);
      root.appendChild(body);
      var legend = h('div', { class: 'row', style: 'gap:10px' }, h('span', { class: 'small muted' }, t('graph.legend')), h('span', { class: 'tier-dot core' }), h('span', { class: 'small' }, t('proj.tier_core')), h('span', { class: 'tier-dot adjacent' }), h('span', { class: 'small' }, t('proj.tier_adjacent')), h('span', { class: 'tier-dot exploratory' }), h('span', { class: 'small' }, t('proj.tier_exploratory')),
        h('span', { class: 'small muted', style: 'margin-left:auto' }, t('graph.stronger')));
      root.appendChild(h('div', { class: 'row', style: 'margin-top:8px' }, legend, h('span', { class: 'spacer' }), status));
      panel.appendChild(h('p', { class: 'muted small' }, t('graph.select_hint')));
      load(false);
      function load(force) {
        var mine = ++seq;
        clear(stage).appendChild(R.state('loading'));
        // the first visit waits for the server; a revisit draws the cached graph at once; Refresh asks the server
        var promise = force ? R.fresh('getTopicGraph') : R.API('getTopicGraph');
        promise.then(function (data) {
          if (mine !== seq) return;
          status.textContent = t('graph.live') + ' · ' + t('graph.updated') + ' ' + R.fmtDate(data.generated_at, true) + ' · ' + R.num(data.totals.feed) + ' ' + t('graph.articles');
          try { render(data); } catch (e) { clear(stage).appendChild(R.state('error', String(e && e.message || e))); }
          R.settleScroll();
        }).catch(function (e) { if (mine === seq) clear(stage).appendChild(R.state('error', R.errorMessage(e), function () { load(true); })); });
      }
      function render(data) {
        if (root._rrGraphCleanup) root._rrGraphCleanup(); // window listeners of a previous render
        clear(stage);
        if (!data.nodes.length) { stage.appendChild(R.empty(t('graph.empty'))); return; }
        var recent = G.range === '30d';
        var nodes = data.nodes.map(function (n) { return { id: n.id, name: n.name, tier: n.tier || 'adjacent', desc: n.description || '', total: recent ? n.feed_30d : n.feed_total, all: n.feed_total, m30: n.feed_30d, m7: n.feed_7d, matched: n.matched_total, terms: n.top_terms || [], x: 0, y: 0, vx: 0, vy: 0, fixed: false, outer: false, r: 14 }; });
        var byIdx = {}; nodes.forEach(function (n, i) { byIdx[n.id] = i; });
        var edges = data.edges.filter(function (e) { return (recent ? e.recent : e.count) > 0 && byIdx[e.a] !== undefined && byIdx[e.b] !== undefined; }).map(function (e) { return { a: byIdx[e.a], b: byIdx[e.b], count: recent ? e.recent : e.count, recent: e.recent, all: e.count, strength: recent ? e.recent_strength : e.strength }; });
        var maxN = Math.max.apply(null, nodes.map(function (n) { return n.total; }).concat([1])), maxE = Math.max.apply(null, edges.map(function (e) { return e.count; }).concat([1]));
        nodes.forEach(function (n) { n.r = 13 + 17 * Math.sqrt(n.total / maxN); });
        place(nodes, edges);
        settle(nodes, edges, 360, 1);
        // ---- DOM
        var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'graph-svg', role: 'img', 'aria-label': t('graph.title') });
        var viewport = svgEl('g', { class: 'graph-viewport' });
        var gEdges = svgEl('g'), gNodes = svgEl('g');
        viewport.appendChild(gEdges); viewport.appendChild(gNodes); svg.appendChild(viewport);
        stage.appendChild(svg);
        var view = { k: 1, x: 0, y: 0 };
        function applyView() { viewport.setAttribute('transform', 'translate(' + view.x + ' ' + view.y + ') scale(' + view.k + ')'); }
        function scale(f) { var k2 = clamp(view.k * f, 0.5, 4); view.x = W / 2 - (W / 2 - view.x) * k2 / view.k; view.y = H / 2 - (H / 2 - view.y) * k2 / view.k; view.k = k2; applyView(); }
        var zoom = h('div', { class: 'graph-zoom' }, h('button', { class: 'icon-btn', title: t('graph.zoom_in'), 'aria-label': t('graph.zoom_in'), onclick: function () { scale(1.25); } }, '+'),
          h('button', { class: 'icon-btn', title: t('graph.zoom_out'), 'aria-label': t('graph.zoom_out'), onclick: function () { scale(0.8); } }, '−'),
          h('button', { class: 'icon-btn', title: t('graph.reset'), 'aria-label': t('graph.reset'), onclick: function () { view = { k: 1, x: 0, y: 0 }; applyView(); } }, '⌂'));
        stage.appendChild(zoom);
        var edgeEls = edges.map(function (e, i) {
          var line = svgEl('line', { class: 'graph-edge', 'stroke-width': (1 + 4 * Math.sqrt(e.count / maxE)).toFixed(2) });
          var hit = svgEl('line', { class: 'graph-edge-hit' });
          hit.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); select({ edge: i }); });
          gEdges.appendChild(line); gEdges.appendChild(hit);
          return { line: line, hit: hit };
        });
        var nodeEls = nodes.map(function (n, i) {
          var g = svgEl('g', { class: 'graph-node ' + n.tier + (n.outer ? ' isolated' : '') });
          g.appendChild(svgEl('circle', { r: n.r.toFixed(1) }));
          var label = svgEl('text', { class: 'graph-label', y: (n.r + 14).toFixed(1), 'text-anchor': 'middle' });
          label.textContent = n.id + ' · ' + (n.name.length > 30 ? n.name.slice(0, 29) + '…' : n.name);
          g.appendChild(label);
          var title = svgEl('title'); title.textContent = n.id + ' · ' + n.name + (n.total ? ' — ' + n.total : ''); g.appendChild(title);
          g.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); startDrag(ev, i); });
          g.addEventListener('pointerenter', function () { hover(i); });
          g.addEventListener('pointerleave', function () { hover(null); });
          gNodes.appendChild(g);
          return g;
        });
        function draw() {
          edges.forEach(function (e, i) { var a = nodes[e.a], b = nodes[e.b]; edgeEls[i].line.setAttribute('x1', a.x); edgeEls[i].line.setAttribute('y1', a.y); edgeEls[i].line.setAttribute('x2', b.x); edgeEls[i].line.setAttribute('y2', b.y); edgeEls[i].hit.setAttribute('x1', a.x); edgeEls[i].hit.setAttribute('y1', a.y); edgeEls[i].hit.setAttribute('x2', b.x); edgeEls[i].hit.setAttribute('y2', b.y); });
          nodes.forEach(function (n, i) { nodeEls[i].setAttribute('transform', 'translate(' + n.x.toFixed(1) + ' ' + n.y.toFixed(1) + ')'); });
        }
        draw(); applyView();
        // ---- selection + highlight
        var selected = null, hovers = null;
        function neighbours(idx) { var s = {}; edges.forEach(function (e) { if (e.a === idx) s[e.b] = true; if (e.b === idx) s[e.a] = true; }); return s; }
        function highlight() {
          var focus = hovers !== null ? hovers : (selected && selected.node !== undefined ? selected.node : null), nb = focus !== null ? neighbours(focus) : null, selEdge = selected && selected.edge !== undefined ? selected.edge : null;
          nodes.forEach(function (n, i) { nodeEls[i].classList.toggle('dim', (nb !== null && i !== focus && !nb[i]) || (selEdge !== null && i !== edges[selEdge].a && i !== edges[selEdge].b)); nodeEls[i].classList.toggle('focus', i === focus || (selEdge !== null && (i === edges[selEdge].a || i === edges[selEdge].b))); });
          edges.forEach(function (e, i) { edgeEls[i].line.classList.toggle('dim', (nb !== null && e.a !== focus && e.b !== focus) || (selEdge !== null && i !== selEdge)); edgeEls[i].line.classList.toggle('focus', (nb !== null && (e.a === focus || e.b === focus)) || i === selEdge); });
        }
        function hover(i) { hovers = i; highlight(); }
        function select(sel) { selected = sel; highlight(); panelDetails(sel); }
        function panelDetails(sel) {
          clear(panel);
          if (!sel) { panel.appendChild(h('p', { class: 'muted small' }, t('graph.select_hint'))); return; }
          if (sel.node !== undefined) {
            var n = nodes[sel.node];
            var open = h('button', { class: 'btn small', onclick: function () { R.V.feedFilter({ cluster_id: n.id }); R.go('feed'); } }, t('graph.open_feed'));
            panel.appendChild(h('h2', null, n.id + ' · ' + n.name));
            panel.appendChild(h('div', { class: 'row', style: 'margin-bottom:8px' }, R.chip(t('proj.tier_' + n.tier), 'tier-' + n.tier), open));
            if (n.desc) panel.appendChild(h('p', { class: 'small muted' }, n.desc));
            panel.appendChild(h('div', { class: 'stat' }, h('span', null, t('graph.in_feed')), h('span', { class: 'num' }, R.num(n.all))));
            panel.appendChild(h('div', { class: 'stat' }, h('span', null, t('graph.last_30d')), h('span', { class: 'num' }, R.num(n.m30))));
            panel.appendChild(h('div', { class: 'stat' }, h('span', null, t('graph.last_7d')), h('span', { class: 'num' }, R.num(n.m7))));
            panel.appendChild(h('div', { class: 'stat' }, h('span', null, t('graph.matched_total')), h('span', { class: 'num' }, R.num(n.matched))));
            panel.appendChild(h('h3', { style: 'margin-top:12px' }, t('graph.top_terms')));
            panel.appendChild(n.terms.length ? h('div', { class: 'row' }, n.terms.map(function (x) { return R.chip(x.term, 'info', x.n + '×'); })) : h('p', { class: 'muted small' }, t('common.none_yet')));
            panel.appendChild(h('h3', { style: 'margin-top:12px' }, t('graph.related')));
            var rel = edges.map(function (e, i) { return { i: i, o: e.a === sel.node ? e.b : e.a, c: e.count, r: e.recent, on: e.a === sel.node || e.b === sel.node }; }).filter(function (x) { return x.on; }).sort(function (x, y) { return y.c - x.c; });
            panel.appendChild(rel.length ? h('div', { class: 'col', style: 'gap:4px' }, rel.map(function (x) { var o = nodes[x.o]; return h('button', { class: 'graph-rel', onclick: function () { select({ node: x.o }); } }, h('span', { class: 'tier-dot ' + o.tier }), h('span', { class: 'grow', style: 'text-align:start' }, o.id + ' · ' + o.name), h('span', { class: 'small muted num' }, x.c)); })) : h('p', { class: 'muted small' }, t('common.none')));
            return;
          }
          var e = edges[sel.edge], a = nodes[e.a], b = nodes[e.b];
          panel.appendChild(h('h2', null, t('graph.connection')));
          panel.appendChild(h('p', null, h('strong', null, a.id), ' ↔ ', h('strong', null, b.id)));
          panel.appendChild(h('p', { class: 'small muted' }, a.name, ' · ', b.name));
          panel.appendChild(h('p', null, h('span', { class: 'num', style: 'font-size:20px;font-weight:700' }, R.num(e.count)), ' ' + t('graph.shared'), e.recent ? h('span', { class: 'small muted' }, ' · ' + R.num(e.recent) + ' ' + t('graph.shared_recent')) : null));
          [['a', e.a], ['b', e.b]].forEach(function (p) { var n = nodes[p[1]]; panel.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn secondary small', onclick: function () { select({ node: p[1] }); } }, n.id), h('button', { class: 'btn ghost small', onclick: function () { R.V.feedFilter({ cluster_id: n.id }); R.go('feed'); } }, t('graph.open_feed') + ' · ' + n.id))); });
        }
        // ---- pointer: drag node / pan background / wheel zoom
        var drag = null, pan = null, anim = null;
        function world(ev) { var r = svg.getBoundingClientRect(); var px = (ev.clientX - r.left) / r.width * W, py = (ev.clientY - r.top) / r.height * H; return { x: (px - view.x) / view.k, y: (py - view.y) / view.k }; }
        function animate(frames) {
          if (anim) cancelAnimationFrame(anim);
          var reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* ignore */ }
          if (reduce) { settle(nodes, edges, 60, 0.3); draw(); return; }
          var f = 0;
          (function frame() { for (var i = 0; i < 3; i++) step(nodes, edges, 0.3 * (1 - f / frames) + 0.02); draw(); if (++f < frames) anim = requestAnimationFrame(frame); else anim = null; })();
        }
        function startDrag(ev, idx) {
          ev.preventDefault();
          var p = world(ev), n = nodes[idx];
          drag = { idx: idx, dx: n.x - p.x, dy: n.y - p.y }; n.fixed = true;
          select({ node: idx });
        }
        svg.addEventListener('pointerdown', function (ev) { ev.preventDefault(); pan = { x: ev.clientX, y: ev.clientY, vx: view.x, vy: view.y }; });
        function onMove(ev) {
          if (drag) {
            var p = world(ev), n = nodes[drag.idx];
            n.x = clamp(p.x + drag.dx, PAD, W - PAD); n.y = clamp(p.y + drag.dy, PAD, H - PAD);
            for (var i = 0; i < 4; i++) step(nodes, edges, 0.25); draw(); // live re-layout while dragging
          } else if (pan) {
            var r = svg.getBoundingClientRect();
            view.x = pan.vx + (ev.clientX - pan.x) * W / r.width; view.y = pan.vy + (ev.clientY - pan.y) * H / r.height; applyView();
          }
        }
        function onUp() {
          if (drag) { nodes[drag.idx].fixed = false; drag = null; animate(40); }
          pan = null;
        }
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        root._rrGraphCleanup = function () { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); if (anim) cancelAnimationFrame(anim); anim = null; };
        svg.addEventListener('wheel', function (ev) { ev.preventDefault(); var r = svg.getBoundingClientRect(); var px = (ev.clientX - r.left) / r.width * W, py = (ev.clientY - r.top) / r.height * H; var k2 = clamp(view.k * (ev.deltaY < 0 ? 1.15 : 1 / 1.15), 0.5, 4); view.x = px - (px - view.x) * k2 / view.k; view.y = py - (py - view.y) * k2 / view.k; view.k = k2; applyView(); }, { passive: false });
        svg.addEventListener('dblclick', function () { view = { k: 1, x: 0, y: 0 }; applyView(); });
      }
    };
  })();


// ==== ViewsFeed ====

  // Views: Dashboard, Feed / Explorer, Article detail (lean: metadata, abstract, why-matched, library).
  (function () {
    'use strict';
    var R = window.RR;
    var V = R.V = R.V || {};
    var t = R.t, h = R.h, clear = R.clear;
    var loadOrFail = function (root, promise, render) { R.loadOrFail(root, promise, render); }; // shared (ClientCore): cached answers render at once
    function activeProjects() { return ((R.S.bootstrap || {}).projects || []).filter(function (p) { return p.active !== false; }); }

    // ------------------------------------------------------------ Dashboard
    V.dashboard = function (root) {
      loadOrFail(root, R.API('getDashboard'), function (d) {
        var k = d.kpis;
        if (R.S.unread !== k.eligible_unread_7d) { R.S.unread = k.eligible_unread_7d; R.renderNav(); } // feeds the badge on the Feed tab
        var kpi = function (label, value, accent) { return h('div', { class: 'card kpi' + (accent ? ' accent' : '') }, h('div', { class: 'v' }, value), h('div', { class: 'l' }, label)); };
        var runBtn = h('button', { class: 'btn', onclick: function () { runNow(runBtn, root, V.dashboard); } }, t('mon.run_now'));
        root.appendChild(h('div', { class: 'toolbar' }, h('h1', { style: 'margin:0;font-size:20px' }, t('dash.title')), h('span', { class: 'spacer' }), h('a', { class: 'btn secondary', href: '#/graph' }, t('nav.graph')), h('a', { class: 'btn secondary', href: '#/feed' }, t('dash.go_feed')), runBtn));
        // Known engine states are worded locally; source/job alerts show the server's factual detail as is.
        var localAlert = { no_trigger: 'mon.no_trigger', paused: 'mon.paused', manual_review: 'dash.alert_review', failed: 'dash.alert_failed' };
        (d.alerts || []).forEach(function (a) {
          var known = a.type === 'engine' || a.type === 'jobs' ? localAlert[a.id] : null;
          var text = known ? t(known) : (a.detail || '');
          root.appendChild(h('div', { class: 'alert ' + (a.severity === 'error' ? 'error' : (a.severity === 'info' ? 'info' : '')) }, h('strong', null, a.type === 'source' ? (a.id + ': ') : ''), text));
        });
        root.appendChild(h('div', { class: 'grid kpi' },
          kpi(t('dash.kpi_new_today'), R.num(k.new_today)), kpi(t('dash.kpi_new_7d'), R.num(k.new_7d), true), kpi(t('dash.kpi_eligible'), R.num(k.eligible_total)), kpi(t('dash.kpi_unread_7d'), R.num(k.eligible_unread_7d), k.eligible_unread_7d > 0),
          kpi(t('dash.kpi_saved'), R.num(k.saved)), kpi(t('dash.kpi_needs_review'), R.num(k.needs_review))));
        var bars = function (rows, labelFn, valueFn, max) {
          if (!rows.length) return h('p', { class: 'muted small' }, t('common.none_yet'));
          return h('div', { class: 'bars' }, rows.map(function (r) { var v = valueFn(r); return h('div', { class: 'bar' }, h('span', { class: 'bar-label', title: labelFn(r) }, labelFn(r)), h('div', { class: 'track' }, h('div', { class: 'fill', style: 'width:' + (max ? Math.round(100 * v / max) : 0) + '%' })), h('span', { class: 'n' }, v)); }));
        };
        var projects = (d.per_project || []);
        var trendBox = h('div', null, R.state('loading'));
        var left = h('div', null);
        // Several active projects: per-project first. One project (the default): clusters are the breakdown.
        if (projects.length > 1) {
          var maxP = Math.max.apply(null, projects.map(function (p) { return p.total; }).concat([1]));
          left.appendChild(h('div', { class: 'card' }, h('h2', null, t('dash.per_project')), h('div', { class: 'row small muted', style: 'margin-bottom:8px' }, t('dash.per_cluster')), bars(projects, function (p) { return p.name + ' (' + p.project_id + ')'; }, function (p) { return p.total; }, maxP)));
        }
        left.appendChild(h('div', { class: 'card' }, h('h2', null, t('dash.clusters_7d')), h('div', { class: 'row small muted', style: 'margin-bottom:8px' }, h('a', { href: '#/graph' }, t('nav.graph'))),
          bars(d.per_cluster_week, function (c) { return c.name || c.cluster_id; }, function (c) { return c.count; }, Math.max.apply(null, d.per_cluster_week.map(function (c) { return c.count; }).concat([1])))));
        left.appendChild(h('div', { class: 'card' }, h('h2', null, t('dash.trend')), h('p', { class: 'small muted' }, t('dash.trend_note')), trendBox));
        // engine card: schedule state, last run, quick actions
        var sc = d.scheduler || {};
        var last = (d.runs || [])[0];
        var engineCard = h('div', { class: 'card' }, h('h2', null, t('dash.engine')),
          h('div', { class: 'status-line' }, R.chip(sc.paused ? t('mon.paused') : (sc.active ? t('mon.trigger_active') : t('mon.no_trigger')), sc.paused ? 'warn' : (sc.active ? 'ok' : 'warn')),
            sc.schedule_enabled && sc.mode ? h('span', { class: 'small muted' }, sc.mode === 'interval' ? t('mon.mode_interval').replace('N', sc.interval_hours) : t('mon.mode_daily') + ' ' + (sc.daily_hours || []).join(',')) : null),
          h('p', { class: 'small muted' }, t('dash.last_run') + ': ' + (last ? R.fmtDate(last.started_at, true) + ' · ' + R.outcomeLabel(last.outcome) + ' · ' + t('mon.new') + ' ' + last.new_count + ' · ' + t('mon.eligible') + ' ' + last.relevant_count : t('dash.no_run_yet'))),
          h('div', { class: 'row' }, h('a', { class: 'btn secondary small', href: '#/monitor' }, t('nav.monitor'))));
        var runsCard = h('div', { class: 'card' }, h('h2', null, t('dash.last_runs')));
        if (d.runs.length) {
          var outcomeCls = function (o) { return o === 'success' ? 'ok' : (o === 'failed' || o === 'aborted' ? 'err' : 'warn'); };
          runsCard.appendChild(h('table', { class: 'table' },
            h('thead', null, h('tr', null, h('th', null, t('common.date')), h('th', null, t('mon.outcome')), h('th', { class: 'num' }, t('mon.new')), h('th', { class: 'num' }, t('mon.eligible')))),
            h('tbody', null, d.runs.map(function (r) {
              return h('tr', null, h('td', { class: 'small nowrap' }, R.fmtDate(r.started_at, true)), h('td', null, R.chip(R.outcomeLabel(r.outcome), outcomeCls(r.outcome))), h('td', { class: 'num' }, r.new_count), h('td', { class: 'num' }, r.relevant_count));
            }))));
        } else runsCard.appendChild(h('p', { class: 'muted small' }, t('dash.no_runs')));
        root.appendChild(h('div', { class: 'grid two', style: 'margin-top:12px' }, left, h('div', null, engineCard, runsCard)));
        drawTrend(trendBox, 'ALL', d.trend, d);
      });
    };
    // Manual run from the dashboard/monitor: synchronous on the server, so the button shows progress.
    function runNow(btn, root, rerender) {
      btn.disabled = true;
      var label = btn.textContent; btn.textContent = '';
      btn.appendChild(h('span', { class: 'spinner' })); btn.appendChild(document.createTextNode(' ' + t('mon.running')));
      R.API('runNow', {}).then(function (r) { R.toast(t('mon.run_result', { outcome: R.outcomeLabel(r.outcome), summary: r.summary }), 'ok'); R.refreshBootstrap().then(function () { rerender(root); }); })
        .catch(function (e) { R.showErr(e); btn.disabled = false; btn.textContent = label; });
    }
    V.runNow = runNow;
    function drawTrend(box, topicId, trend, dash) {
      clear(box);
      var clusters = [{ cluster_id: 'ALL', name: t('common.all') }].concat((R.S.bootstrap.clusters || []).map(function (c) { return { cluster_id: c.cluster_id, name: c.name }; }));
      var sel = R.select(clusters.map(function (c) { return { value: c.cluster_id, label: c.cluster_id === 'ALL' ? c.name : c.cluster_id + ' — ' + c.name }; }), topicId, function (v) {
        if (v === 'ALL') drawTrend(box, 'ALL', dash.trend, dash); else R.API('getTrends', v).then(function (r) { drawTrend(box, v, r.trend, dash); }).catch(R.showErr);
      });
      sel.style.maxWidth = '100%';
      box.appendChild(h('div', { style: 'margin:8px 0' }, sel));
      var weeks = (trend && trend.weeks) || [];
      if (!weeks.length || !trend.snapshot_exists) { box.appendChild(h('p', { class: 'muted small' }, t('dash.trend_empty'))); return; }
      var W = 600, H = 160, pad = 22, bw = (W - pad) / Math.max(1, weeks.length);
      var maxU = Math.max.apply(null, weeks.map(function (w) { return w.unique; }).concat([1]));
      var svgNS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('class', 'trend'); svg.setAttribute('dir', 'ltr');
      var accent = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#1d4ed8';
      weeks.forEach(function (w, i) {
        var x = pad + i * bw, uH = Math.round((H - 30) * w.unique / maxU), eH = Math.round((H - 30) * w.eligible / maxU);
        var r1 = document.createElementNS(svgNS, 'rect'); r1.setAttribute('x', x + 2); r1.setAttribute('y', H - 20 - uH); r1.setAttribute('width', Math.max(2, bw - 4)); r1.setAttribute('height', uH); r1.setAttribute('fill', accent); r1.setAttribute('opacity', '0.35');
        var r2 = document.createElementNS(svgNS, 'rect'); r2.setAttribute('x', x + 2); r2.setAttribute('y', H - 20 - eH); r2.setAttribute('width', Math.max(2, bw - 4)); r2.setAttribute('height', eH); r2.setAttribute('fill', accent);
        var title = document.createElementNS(svgNS, 'title'); title.textContent = w.bucket + ' · ' + w.unique + ' / ' + w.eligible + ' · sources ' + w.sources; r2.appendChild(title);
        var lbl = document.createElementNS(svgNS, 'text'); lbl.setAttribute('x', x + bw / 2); lbl.setAttribute('y', H - 6); lbl.setAttribute('text-anchor', 'middle'); lbl.setAttribute('font-size', '9'); lbl.setAttribute('fill', 'currentColor'); lbl.setAttribute('opacity', '0.6'); lbl.textContent = w.bucket.slice(5);
        svg.appendChild(r1); svg.appendChild(r2); svg.appendChild(lbl);
      });
      box.appendChild(svg);
      box.appendChild(h('div', { class: 'row small muted' }, h('span', null, '▪ ' + t('mon.eligible')), h('span', null, '▨ ' + t('dash.trend')), h('span', null, t('common.total') + ': ' + weeks.reduce(function (s, w) { return s + w.unique; }, 0))));
    }

    // ------------------------------------------------------------ Feed / Explorer
    var F = { view: 'feed', q: '', project_id: '', cluster_id: '', source_id: '', type: '', read_status: '', saved_only: false, has_fulltext: '', status: '', from: '', to: '', date_field: 'published_at', sort: 'priority', min_score: '', page: 1, page_size: 25 };
    // Preset feed filters from another view (e.g. the topic graph opens one cluster in the feed).
    V.feedFilter = function (f) { Object.assign(F, { q: '', project_id: '', cluster_id: '', source_id: '', type: '', read_status: '', saved_only: false, status: '', from: '', to: '', min_score: '', sort: 'priority', page: 1 }, f || {}); };
    V.feed = function (root, explorer) {
      F.view = explorer ? 'explorer' : 'feed';
      if (F.view === 'feed') F.status = '';
      if (F.page_size !== R.S.bootstrap.page_size) F.page_size = R.S.bootstrap.page_size || 25;
      var b = R.S.bootstrap;
      var projects = activeProjects();
      var list = h('div', { class: 'col', style: 'gap:10px' });
      var count = h('span', { class: 'muted small' });
      var filtersOpen = false;
      var filters = h('div', { class: 'filters', style: 'display:none' },
        projects.length > 1 ? R.field(t('feed.filter_project'), R.select([{ value: '', label: t('common.all') }].concat(projects.map(function (p) { return { value: p.project_id, label: p.project_id + ' — ' + p.name }; })).concat([{ value: 'NONE', label: t('feed.project_none') }]), F.project_id, function (v) { F.project_id = v; reload(); })) : null,
        R.field(t('feed.filter_cluster'), R.select([{ value: '', label: t('common.all') }].concat(b.clusters.map(function (c) { return { value: c.cluster_id, label: c.cluster_id + ' — ' + c.name }; })), F.cluster_id, function (v) { F.cluster_id = v; reload(); })),
        R.field(t('feed.filter_source'), R.select([{ value: '', label: t('common.all') }].concat(b.sources.map(function (s) { return { value: s.source_id, label: s.name }; })), F.source_id, function (v) { F.source_id = v; reload(); })),
        R.field(t('feed.filter_type'), R.select([{ value: '', label: t('common.all') }, { value: 'preprint', label: t('feed.type_preprint') }, { value: 'journal-article', label: t('feed.type_journal-article') }, { value: 'proceedings-article', label: t('feed.type_proceedings-article') }, { value: 'other', label: t('feed.type_other') }], F.type, function (v) { F.type = v; reload(); })),
        R.field(t('feed.filter_read'), R.select([{ value: '', label: t('common.all') }, { value: 'unread', label: t('feed.read_unread') }, { value: 'reading', label: t('feed.read_reading') }, { value: 'read', label: t('feed.read_read') }, { value: 'skipped', label: t('feed.read_skipped') }], F.read_status, function (v) { F.read_status = v; reload(); })),
        explorer ? R.field(t('feed.filter_status'), R.select([{ value: '', label: t('common.all') }, { value: 'active', label: t('feed.status_active') }, { value: 'needs_review', label: t('feed.status_needs_review') }, { value: 'excluded', label: t('feed.status_excluded') }, { value: 'retracted', label: t('feed.status_retracted') }], F.status, function (v) { F.status = v; reload(); })) : null,
        explorer ? R.field(t('feed.min_score'), R.input('number', F.min_score, { min: 0, max: 100, step: 1, on: { change: function (e) { F.min_score = e.target.value; reload(); } } })) : null,
        R.field(t('feed.filter_from'), R.input('date', F.from, { on: { change: function (e) { F.from = e.target.value; reload(); } } })),
        R.field(t('feed.filter_to'), R.input('date', F.to, { on: { change: function (e) { F.to = e.target.value; reload(); } } })),
        R.field(t('feed.sort_published') + ' / ' + t('feed.filter_discovered'), R.select([{ value: 'published_at', label: t('feed.sort_published') }, { value: 'first_seen_at', label: t('feed.sort_discovered') }], F.date_field, function (v) { F.date_field = v; reload(); })),
        R.field(t('feed.saved') + '?', h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: F.saved_only, on: { change: function (e) { F.saved_only = e.target.checked; reload(); } } }), t('lib.tab_saved')))
      );
      var searchTimer = null;
      var search = R.input('search', F.q, { placeholder: t('feed.search_ph'), style: 'min-width:220px;flex:1', on: { input: function (e) { clearTimeout(searchTimer); searchTimer = setTimeout(function () { F.q = e.target.value; F.page = 1; reload(); }, 350); } } });
      var sortSel = R.select([{ value: 'priority', label: t('feed.sort_priority') }, { value: 'relevance', label: t('feed.sort_relevance') }, { value: 'published_at', label: t('feed.sort_published') }, { value: 'first_seen_at', label: t('feed.sort_discovered') }, { value: 'title', label: t('feed.sort_title') }], F.sort, function (v) { F.sort = v; reload(); });
      var toggleBtn = h('button', { class: 'btn secondary small', onclick: function () { filtersOpen = !filtersOpen; filters.style.display = filtersOpen ? '' : 'none'; toggleBtn.setAttribute('aria-expanded', filtersOpen ? 'true' : 'false'); } }, t('feed.filters_toggle'));
      var clearBtn = h('button', { class: 'btn ghost small', onclick: function () { V.feedFilter(); search.value = ''; sortSel.value = F.sort; root.dispatchEvent(new CustomEvent('rr-refresh')); } }, t('common.clear'));
      root.appendChild(h('div', { class: 'toolbar' }, h('h1', { style: 'margin:0;font-size:20px' }, t(F.view === 'feed' ? 'feed.title' : 'feed.explorer_title')), h('span', { class: 'spacer' }), search, sortSel, toggleBtn, clearBtn));
      root.appendChild(h('p', { class: 'muted small', style: 'margin:0 0 10px' }, t(F.view === 'feed' ? 'feed.subtitle' : 'feed.explorer_subtitle')));
      root.appendChild(filters);
      root.appendChild(h('div', { class: 'toolbar' }, count, h('a', { class: 'spacer' }), h('span', { class: 'small muted' }, t('app.online_note'))));
      root.appendChild(list);
      var pageBox = h('div');
      root.appendChild(pageBox);
      if (window.matchMedia('(min-width: 761px)').matches) { filters.style.display = ''; filtersOpen = true; }
      if (root._rrRefresh) root.removeEventListener('rr-refresh', root._rrRefresh);
      root._rrRefresh = function () { reload(); };
      root.addEventListener('rr-refresh', root._rrRefresh);
      function reload() { F.page = 1; load(); }
      var seq = 0;
      function draw(r) {
        clear(list); clear(pageBox);
        count.textContent = t('common.results', { n: r.total });
        if (!r.items.length) { list.appendChild(R.empty(t(F.view === 'feed' ? 'feed.empty' : 'common.empty'))); R.settleScroll(); return; }
        var multi = activeProjects().length > 1;
        r.items.forEach(function (it) { list.appendChild(articleCard(it, load, multi)); });
        pageBox.appendChild(R.pager(r.total, r.page, r.page_size, function (p) { F.page = p; load(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
        R.settleScroll();
      }
      function load() {
        var mine = ++seq;
        clear(list).appendChild(R.state('loading'));
        var promise = R.API('queryArticles', Object.assign({}, F));
        promise.then(function (r) { if (mine === seq) draw(r); }).catch(function (e) { if (mine === seq) clear(list).appendChild(R.state('error', R.errorMessage(e), load)); });
        if (promise.updated) promise.updated(function (r) { // background refresh of a page shown from the cache
          if (mine !== seq || !document.body.contains(list)) return;
          var a = document.activeElement;
          if (a && a !== document.body && root.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return;
          draw(r);
        });
      }
      load();
    };
    function readSelect(item, onChange) {
      return R.select([{ value: 'unread', label: t('feed.read_unread') }, { value: 'reading', label: t('feed.read_reading') }, { value: 'read', label: t('feed.read_read') }, { value: 'skipped', label: t('feed.read_skipped') }], item.read_status || 'unread', function (v) {
        R.API('saveLibrary', item.article_id, { read_status: v }).then(function () { R.toast(t('common.saved_ok'), 'ok'); onChange && onChange(); }).catch(R.showErr);
      });
    }
    // Opens the detail before the click: a press or a hover starts the request, so the page is usually
    // there when the navigation happens (the navigation itself shares the same request).
    function prefetchArticle(id) { return function () { R.prefetch('getArticle', id); }; }
    function articleCard(it, onChange, multi) {
      var saved = !!it.saved;
      var saveBtn = h('button', { class: 'btn secondary small', onclick: function () { R.API('saveLibrary', it.article_id, { saved: !saved }).then(function () { saved = !saved; saveBtn.textContent = saved ? t('feed.unsave') : t('feed.save'); R.toast(t('common.saved_ok'), 'ok'); }).catch(R.showErr); } }, saved ? t('feed.unsave') : t('feed.save'));
      var rs = readSelect(it, onChange); rs.style.width = 'auto'; rs.style.padding = '3px 8px'; rs.style.fontSize = '13px';
      var scores = it.scores || [];
      if (multi === undefined) multi = activeProjects().length > 1;
      var scoreChips = scores.map(function (s) { return R.chip((multi ? s.project_id + ' ' : '') + R.score(s.relevance) + (s.is_eligible ? '' : ' (' + t('art.reason_' + s.reason) + ')'), s.is_eligible ? 'project' : '', t('feed.score_label') + (multi ? ' · ' + s.project_id : '') + ' · ' + t('feed.why')); });
      var clusters = [];
      scores.forEach(function (s) { s.clusters.forEach(function (c) { if (clusters.indexOf(c) < 0) clusters.push(c); }); });
      var published = R.fmtDate(it.published_at), seen = R.fmtDate(it.first_seen_at);
      var showSeen = it.first_seen_at && it.published_at && Math.abs(new Date(it.first_seen_at) - new Date(it.published_at)) > 86400000 * 1.5;
      var sources = it.source_count || (it.source_ids || []).length || 1; // kept by the engine on the article (Article_Sources is not loaded for a list page)
      var card = h('div', { class: 'article card' + (it.status === 'needs_review' ? ' needs-review' : ' ' + it.status) },
        h('h3', { class: 'title' }, h('a', { href: '#/article/' + it.article_id, dir: 'auto', on: { pointerdown: prefetchArticle(it.article_id), mouseover: prefetchArticle(it.article_id), focus: prefetchArticle(it.article_id) } }, it.title)),
        h('div', { class: 'meta' }, h('span', { dir: 'auto' }, it.authors_display || ''), it.venue ? h('span', null, ' · ' + it.venue) : null, h('span', { class: 'muted' }, ' · ' + t('feed.published') + ' ' + published), showSeen ? h('span', { class: 'muted' }, ' · ' + t('feed.discovered') + ' ' + seen) : null, !it.metadata_complete ? R.chip(t('feed.title_only'), 'warn') : null),
        h('div', { class: 'badges' }, scoreChips.length ? scoreChips : R.chip(t('art.not_matched')), clusters.length ? R.chip(clusters.join(' · '), 'info', t('feed.filter_cluster')) : null, R.chip(t('feed.type_' + it.type)),
          it.status === 'needs_review' ? R.chip(t('feed.review_notice'), 'warn') : null, it.status === 'excluded' ? R.chip(t('feed.excluded'), 'err') : null, it.status === 'retracted' ? R.chip(t('feed.retracted'), 'err') : null,
          sources > 1 ? R.chip(sources + '× ' + t('art.source_count')) : null),
        h('div', { class: 'actions' }, R.link(it.canonical_url, t('feed.open_source'), 'btn secondary small'), saveBtn, rs));
      return card;
    }

    // ------------------------------------------------------------ Article detail
    V.article = function (root, id) {
      if (root._rrDetail) { root.removeEventListener('rr-reload', root._rrDetail); root.removeEventListener('rr-reload-detail', root._rrDetail2); }
      root._rrDetail = function () { loadOrFail(root, R.API('getArticle', id), function (d) { renderArticle(root, d); }); };
      root._rrDetail2 = function (e) { clear(root); renderArticle(root, e.detail); };
      root.addEventListener('rr-reload', root._rrDetail);
      root.addEventListener('rr-reload-detail', root._rrDetail2);
      root._rrDetail();
    };
    function renderArticle(root, d) {
      var a = d.article;
      var head = h('div', { class: 'detail-head' },
        h('a', { href: 'javascript:history.back()', class: 'small' }, '‹ ' + t('common.back')),
        h('h1', { dir: 'auto' }, a.canonical_title),
        h('div', { class: 'row small muted' }, h('span', { dir: 'auto' }, a.authors_full || a.authors_display || ''), a.venue ? h('span', null, '· ' + a.venue) : null, a.year ? h('span', null, '· ' + a.year) : null, R.chip(t('feed.type_' + a.type)), a.status !== 'active' ? R.chip(t('feed.status_' + a.status), 'warn') : null),
        h('div', { class: 'row small muted' }, h('span', null, t('art.published_at') + ': ' + R.fmtDate(a.published_at)), a.journal_published_at ? h('span', null, '· ' + t('art.journal_published_at') + ': ' + R.fmtDate(a.journal_published_at)) : null, a.first_preprint_at ? h('span', null, '· ' + t('art.first_preprint_at') + ': ' + R.fmtDate(a.first_preprint_at)) : null, h('span', null, '· ' + t('art.first_seen_at') + ': ' + R.fmtDate(a.first_seen_at, true))));
      root.appendChild(head);
      if (a.status === 'needs_review') root.appendChild(h('div', { class: 'alert' }, h('strong', null, t('art.review_title') + ': '), a.review_reason || ''));
      if (a.status === 'retracted') root.appendChild(h('div', { class: 'alert error' }, t('art.retraction_notice'), ' ', a.retraction_note || ''));
      var left = h('div', { class: 'col' }), right = h('div', { class: 'col' });
      left.appendChild(h('div', { class: 'card' }, h('h2', null, t('art.metadata')),
        a.abstract ? h('div', { class: 'abstract', dir: 'auto' }, a.abstract) : h('p', { class: 'muted' }, t('art.no_abstract')),
        h('div', { class: 'col', style: 'margin-top:12px;gap:4px;font-size:13.5px' },
          h('div', null, h('span', { class: 'muted' }, t('art.doi') + ': '), a.doi ? R.link('https://doi.org/' + a.doi, a.doi, 'mono') : h('span', { class: 'muted' }, t('common.none'))),
          h('div', null, h('span', { class: 'muted' }, t('art.arxiv') + ': '), a.arxiv_id ? R.link('https://arxiv.org/abs/' + a.arxiv_id, a.arxiv_id + (a.arxiv_version ? 'v' + a.arxiv_version : ''), 'mono') : h('span', { class: 'muted' }, t('common.none'))),
          h('div', null, h('span', { class: 'muted' }, t('art.sources') + ': '), (d.sources || []).map(function (s) { return R.chip(s.source_name || s.source_id, '', s.source_url); })),
          a.subjects ? h('div', null, h('span', { class: 'muted' }, t('art.subjects') + ': '), h('span', { dir: 'auto' }, a.subjects)) : null,
          a.keywords_display && a.keywords_display !== a.subjects ? h('div', null, h('span', { class: 'muted' }, t('art.keywords') + ': '), h('span', { dir: 'auto' }, a.keywords_display)) : null,
          a.citation_count !== null && a.citation_count !== undefined ? h('div', { class: 'muted' }, t('art.citation_count') + ': ' + a.citation_count) : null),
        h('div', { class: 'row', style: 'margin-top:10px' }, R.link(a.canonical_url, t('art.open_page'), 'btn'))));
      right.appendChild(scoresCard(d.scores || [], d.hidden_scores || 0));
      right.appendChild(libraryCard(d));
      right.appendChild(exportCard(a));
      if (a.status === 'needs_review') right.appendChild(reviewCard(d));
      root.appendChild(h('div', { class: 'detail-grid' }, left, right));
    }
    function scoresCard(scores, hidden) {
      var card = h('div', { class: 'card' }, h('h2', null, t('art.why')));
      if (!scores.length) { card.appendChild(h('p', { class: 'muted small' }, t(hidden ? 'art.hidden_only' : 'art.not_matched'))); return card; }
      if (hidden) card.appendChild(h('p', { class: 'muted small', style: 'margin:0 0 8px' }, t('art.hidden_scores', { n: hidden })));
      scores.forEach(function (s) {
        var e = s.score_explanation || {};
        var byField = {};
        (s.matched_keywords || []).forEach(function (m) { (byField[m.field] = byField[m.field] || []).push('“' + m.surface + '”' + (m.type === 'contextual' ? '*' : '')); });
        var reasons = [];
        reasons.push(h('li', null, t('art.relevance') + ' ' + R.score(s.relevance) + ' — ' + t('art.score_for') + ' ' + s.project_id + (e.cluster_scores ? ' (' + e.cluster_scores.map(function (c) { return c.cluster_id + ' ' + c.score; }).join(' · ') + ')' : '')));
        if (e.multi_cluster_bonus) reasons.push(h('li', { class: 'muted' }, t('weights.bonus') + ' +' + e.multi_cluster_bonus));
        ['title', 'abstract', 'subjects'].forEach(function (f) { if (byField[f]) reasons.push(h('li', null, f + ': ' + byField[f].join(', '))); });
        if (s.matched_anchors && s.matched_anchors.length) reasons.push(h('li', null, t('art.anchors') + ': ' + s.matched_anchors.map(function (x) { return x.group + ' (' + (x.term || x.surface || '') + ')'; }).join(', ')));
        if (e.penalty) reasons.push(h('li', null, t('art.penalty') + ': −' + e.penalty + (e.negatives && e.negatives.length ? ' (' + e.negatives.join(', ') + ')' : '')));
        (e.notes || []).forEach(function (n) { if (n.indexOf('negative') !== 0) reasons.push(h('li', { class: 'muted' }, t('art.note_' + n) !== 'art.note_' + n ? t('art.note_' + n) : n)); });
        reasons.push(h('li', null, t('art.freshness') + ' ' + R.score(s.freshness) + (e.freshness && e.freshness.age_days !== undefined ? ' (' + e.freshness.age_days + 'd)' : '') + ' · ' + t('art.following') + ' ' + R.score(s.following) + (e.following_matches && e.following_matches.length ? ' (' + e.following_matches.map(function (m) { return m.type + '=' + m.name; }).join(', ') + ')' : '')));
        reasons.push(h('li', null, t('art.priority') + ' ' + R.score(s.priority) + (e.threshold !== undefined ? ' · ' + t('proj.threshold') + ' ' + e.threshold + (e.tier ? ' (' + t('proj.tier_' + e.tier) + ')' : '') : '')));
        card.appendChild(h('div', { class: 'excerpt', style: 'border-inline-start-color:var(--border-2)' },
          h('div', { class: 'row' }, h('strong', null, s.project_id), R.score(s.relevance), s.is_eligible ? R.chip(t('art.eligible'), 'ok') : R.chip(t('art.not_eligible') + ' — ' + t('art.reason_' + s.eligibility_reason), 'warn'), h('span', { class: 'small muted' }, (s.matched_cluster_ids || '').split(',').filter(Boolean).join(' · '))),
          h('ul', { class: 'explanation' }, reasons)));
      });
      card.appendChild(h('p', { class: 'small muted' }, '* contextual: counted only because an anchor was present. ' + t('art.explain_title') + ' → ' + t('nav.projects')));
      return card;
    }
    function libraryCard(d) {
      var a = d.article, l = d.library || { read_status: 'unread', saved: false, priority: 0, tags: '', notes: '' };
      var sel = readSelect({ article_id: a.article_id, read_status: l.read_status });
      var savedChk = h('input', { type: 'checkbox', checked: !!l.saved, on: { change: function (e) { R.API('saveLibrary', a.article_id, { saved: e.target.checked }).then(function () { R.toast(t('common.saved_ok'), 'ok'); }).catch(R.showErr); } } });
      var pr = R.select([0, 1, 2, 3].map(function (n) { return { value: String(n), label: n === 0 ? '—' : '★'.repeat(n) }; }), String(l.priority || 0), function (v) { R.API('saveLibrary', a.article_id, { priority: +v }).then(function () { R.toast(t('common.saved_ok'), 'ok'); }).catch(R.showErr); });
      var tags = R.input('text', l.tags, { placeholder: t('art.tags_ph') });
      var notes = h('textarea', { class: 'input', placeholder: t('art.my_notes') }); notes.value = l.notes || '';
      return h('div', { class: 'card' }, h('h2', null, t('art.library')),
        h('div', { class: 'row' }, h('div', { class: 'grow' }, R.field(t('art.read_status'), sel)), h('div', { class: 'grow' }, R.field(t('art.priority_label'), pr)), h('label', { class: 'check', style: 'margin-top:22px' }, savedChk, t('feed.saved'))),
        R.field(t('art.tags'), tags),
        R.field(t('art.my_notes'), notes),
        h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { R.API('saveLibrary', a.article_id, { tags: tags.value, notes: notes.value }).then(function () { R.toast(t('common.saved_ok'), 'ok'); }).catch(R.showErr); } }, t('common.save'))));
    }
    function exportCard(a) {
      return h('div', { class: 'card' }, h('h2', null, t('common.export')),
        h('div', { class: 'row' },
          h('button', { class: 'btn secondary small', onclick: function () { R.API('exportMarkdown', [a.article_id]).then(function (r) { R.download(r.filename, r.content, 'text/markdown;charset=utf-8'); R.toast(t('lib.exported'), 'ok'); }).catch(R.showErr); } }, t('art.export_md')),
          h('button', { class: 'btn secondary small', onclick: function () { R.API('exportBibtex', [a.article_id]).then(function (r) { R.download(r.filename, r.content, 'application/x-bibtex;charset=utf-8'); R.toast(t('lib.exported'), 'ok'); }).catch(R.showErr); } }, t('art.export_bib')),
          h('button', { class: 'btn ghost small', onclick: function () { R.copyText(location.href.split('#')[0] + '#/article/' + a.article_id); } }, t('art.copy_link'))));
    }
    function reviewCard(d) {
      var a = d.article;
      var card = h('div', { class: 'card' }, h('h2', null, t('art.review_title')), h('p', { class: 'small muted' }, a.review_reason || ''));
      if (d.review && d.review.candidate) {
        var c = d.review.candidate;
        card.appendChild(h('div', { class: 'excerpt' }, h('div', { class: 'src' }, h('strong', null, t('art.merge_keep') + ': ' + c.article_id), h('a', { href: '#/article/' + c.article_id, dir: 'auto' }, c.title)), h('div', { class: 'src' }, h('strong', null, t('art.merge_drop') + ': ' + a.article_id), h('span', { dir: 'auto' }, a.canonical_title))));
        card.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn danger small', onclick: function () { R.confirm(t('art.merge_btn') + ': ' + a.article_id + ' → ' + c.article_id + '?').then(function (ok) { if (!ok) return; R.API('mergeArticles', c.article_id, a.article_id).then(function (r) { R.toast(t('common.done'), 'ok'); R.go('article/' + c.article_id); }).catch(R.showErr); }); } }, t('art.merge_btn'))));
      }
      card.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn secondary small', onclick: function () { R.API('resolveReview', a.article_id, 'approve').then(function () { R.toast(t('common.saved_ok'), 'ok'); R.go('article/' + a.article_id); }).catch(R.showErr); } }, t('art.review_approve')),
        h('button', { class: 'btn ghost small', onclick: function () { R.API('resolveReview', a.article_id, 'exclude').then(function () { R.toast(t('common.saved_ok'), 'ok'); R.go('article/' + a.article_id); }).catch(R.showErr); } }, t('art.review_exclude'))));
      if (d.merged && d.merged.length) card.appendChild(h('div', { class: 'small muted', style: 'margin-top:8px' }, t('art.merged_list') + ': ', d.merged.map(function (m) { return m.article_id; }).join(', ')));
      return card;
    }
  })();


// ==== ViewsManage ====

  // Views: My Research (projects/clusters/keywords/weights), Following, Library, Sources, Monitor, Settings.
  (function () {
    'use strict';
    var R = window.RR;
    var V = R.V = R.V || {};
    var t = R.t, h = R.h, clear = R.clear;
    function once(root, ev, fn) { var key = '_rr_' + ev; if (root[key]) root.removeEventListener(ev, root[key]); root[key] = fn; root.addEventListener(ev, fn); }
    var loadOrFail = function (root, promise, render) { R.loadOrFail(root, promise, render); }; // shared (ClientCore): cached answers render at once, Retry refetches
    function head(text, subtitle) {
      var el = h('div', null, h('div', { class: 'toolbar', style: 'margin-bottom:4px' }, h('h1', { style: 'margin:0;font-size:20px' }, text)), subtitle ? h('p', { class: 'muted small', style: 'margin:0 0 12px' }, subtitle) : null);
      return el;
    }
    function tabs(items, active, onPick) {
      var bar = h('div', { class: 'tabs' });
      items.forEach(function (it) { bar.appendChild(h('button', { class: it.id === active ? 'active' : '', onclick: function () { onPick(it.id); } }, it.label)); });
      return bar;
    }
    function check(label, checked, onchange) { var c = h('input', { type: 'checkbox', checked: !!checked, on: { change: function (e) { onchange(e.target.checked); } } }); return h('label', { class: 'check' }, c, h('span', null, label)); }
    var TYPE_OPTIONS = function () { return [{ value: 'core', label: t('kw.type_core') }, { value: 'contextual', label: t('kw.type_contextual') }, { value: 'context', label: t('kw.type_context') }, { value: 'anchor', label: t('kw.type_anchor') }, { value: 'negative', label: t('kw.type_negative') }]; };
    var MODE_OPTIONS = function () { return [{ value: 'phrase', label: t('kw.mm_phrase') }, { value: 'word', label: t('kw.mm_word') }, { value: 'abbrev', label: t('kw.mm_abbrev') }, { value: 'prefix', label: t('kw.mm_prefix') }]; };
    var ANCHORS = ['MAGNON', 'CAVITY', 'SPIN', 'HYBRID', 'PHONON', 'OPTICAL'];

    // ------------------------------------------------------------ My Research
    var projTab = 'projects', kwFilter = { cluster_id: '', type: '', q: '' };
    V.projects = function (root) {
      clear(root);
      root.appendChild(head(t('proj.title'), t('proj.subtitle')));
      var body = h('div');
      var bar = tabs([{ id: 'projects', label: t('proj.tab_projects') }, { id: 'clusters', label: t('proj.tab_clusters') }, { id: 'keywords', label: t('proj.tab_keywords') }, { id: 'weights', label: t('proj.tab_weights') }], projTab, function (id) { projTab = id; bar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', b.textContent === ({ projects: t('proj.tab_projects'), clusters: t('proj.tab_clusters'), keywords: t('proj.tab_keywords'), weights: t('proj.tab_weights') })[id]); }); render(); });
      root.appendChild(bar); root.appendChild(body);
      function render() {
        clear(body);
        if (projTab === 'projects') return renderProjects(body);
        if (projTab === 'clusters') return renderClusters(body);
        if (projTab === 'keywords') return renderKeywords(body);
        return renderWeights(body);
      }
      once(root, 'rr-refresh', render);
      render();
    };
    function renderProjects(root) {
      loadOrFail(root, R.API('listProjects'), function (rows) {
        var wrap = h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fit,minmax(300px,1fr))' });
        var active = rows.filter(function (p) { return p.active !== false; }), inactive = rows.filter(function (p) { return p.active === false; });
        if (active.length === 1) wrap.appendChild(h('div', { class: 'card', style: 'grid-column:1/-1' }, h('strong', null, active[0].name), h('p', { class: 'small muted', style: 'margin:4px 0 0' }, t('proj.single_hint'))));
        active.forEach(function (p) { wrap.appendChild(projectCard(p)); });
        if (inactive.length) wrap.appendChild(h('details', { class: 'card', style: 'grid-column:1/-1;border-style:dashed' }, h('summary', { style: 'cursor:pointer' }, t('proj.inactive_projects') + ' (' + inactive.length + ')'), h('p', { class: 'small muted' }, t('proj.inactive_hint')), h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fit,minmax(300px,1fr))' }, inactive.map(projectCard))));
        var blank = { project_id: '', name: '', description: '', active: true, priority: 2, threshold: 40, min_evidence: 0.5, color: '#2563eb', notes: '' };
        wrap.appendChild(h('div', { class: 'card', style: 'border-style:dashed' }, h('h3', null, t('common.add')), projectForm(blank, function () { R.toast(t('common.saved_ok'), 'ok'); renderProjects(root); })));
        root.appendChild(wrap);
      });
    }
    function projectCard(p) { return h('div', { class: 'card' }, projectForm(p, function (after) { R.toast(t('common.saved_ok'), 'ok'); if (after) after(); }), h('p', { class: 'small muted' }, t('proj.active_hint'))); }
    function projectForm(p, onSaved) {
      var f = { project_id: p.project_id, name: p.name, description: p.description || '', active: p.active !== false, priority: p.priority, threshold: p.threshold, min_evidence: p.min_evidence, color: p.color || '#2563eb', notes: p.notes || '' };
      var idIn = R.input('text', f.project_id, { placeholder: 'NEWID', maxlength: 40, disabled: !!p.project_id, class: 'input mono' });
      var nameIn = R.input('text', f.name, { maxlength: 120 });
      var descIn = h('textarea', { class: 'input', style: 'min-height:52px' }); descIn.value = f.description;
      var priIn = R.input('number', f.priority, { min: 0, max: 10, step: 1 });
      var thIn = R.input('number', f.threshold, { min: 0, max: 100, step: 1 });
      var evIn = R.input('number', f.min_evidence, { min: 0, max: 5, step: 0.1 });
      var actChk = h('input', { type: 'checkbox', checked: f.active });
      var colorIn = R.input('color', f.color, { style: 'width:44px;padding:2px;height:32px' });
      return h('div', { class: 'col' },
        h('div', { class: 'row' }, h('strong', null, p.project_id ? p.project_id : t('common.add')), h('span', { class: 'spacer' }), h('label', { class: 'row small', style: 'gap:4px' }, colorIn, p.name ? '' : '')),
        h('div', { class: 'filters' }, R.field(t('kw.project') + ' (id)', idIn), R.field(t('common.name'), nameIn), R.field(t('proj.priority'), priIn), R.field(t('proj.threshold'), thIn, h('span', { class: 'small muted' }, t('proj.threshold_hint'))), R.field(t('proj.min_evidence'), evIn), h('div', { class: 'field' }, h('label', null, t('common.status')), h('label', { class: 'check' }, actChk, t('common.active')), h('span', { class: 'small muted' }, t('proj.active_hint')))),
        R.field(t('proj.description'), descIn),
        h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { R.API('saveProject', { project_id: idIn.value.trim(), name: nameIn.value, description: descIn.value, active: actChk.checked, priority: +priIn.value, threshold: +thIn.value, min_evidence: +evIn.value, color: colorIn.value, notes: f.notes }).then(function () { onSaved(); }).catch(R.showErr); } }, t('common.save'))));
    }
    function renderClusters(root) {
      loadOrFail(root, R.API('listClusters'), function (rows) {
        var wrap = h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fit,minmax(320px,1fr))' });
        rows.forEach(function (c) {
          var nameIn = R.input('text', c.name, { maxlength: 160 });
          var pidsIn = R.input('text', c.project_ids, { placeholder: 'QMAG', class: 'input mono' });
          var tierSel = R.select([{ value: 'core', label: t('proj.tier_core') }, { value: 'adjacent', label: t('proj.tier_adjacent') }, { value: 'exploratory', label: t('proj.tier_exploratory') }], c.priority_tier);
          var descIn = h('textarea', { class: 'input', style: 'min-height:48px' }); descIn.value = c.description || '';
          var actChk = h('input', { type: 'checkbox', checked: !!c.active });
          wrap.appendChild(h('div', { class: 'card' + (c.active ? '' : ' excluded') }, h('h3', null, c.cluster_id + ' · ' + c.name),
            h('div', { class: 'filters' }, R.field(t('common.name'), nameIn), R.field(t('proj.cluster_projects'), pidsIn), R.field(t('common.type'), tierSel)),
            R.field(t('proj.description'), descIn),
            h('div', { class: 'row' }, h('label', { class: 'check' }, actChk, t('common.active')), h('span', { class: 'spacer' }), h('button', { class: 'btn small', onclick: function () { R.API('saveCluster', { cluster_id: c.cluster_id, name: nameIn.value, project_ids: pidsIn.value, priority_tier: tierSel.value, description: descIn.value, active: actChk.checked }).then(function () { R.toast(t('common.saved_ok'), 'ok'); }).catch(R.showErr); } }, t('common.save')))));
        });
        root.appendChild(wrap);
      });
    }
    function renderKeywords(root) {
      var b = R.S.bootstrap;
      var list = h('div');
      var qTimer = null;
      var q = R.input('search', kwFilter.q, { placeholder: t('common.search'), style: 'min-width:180px', on: { input: function (e) { clearTimeout(qTimer); qTimer = setTimeout(function () { kwFilter.q = e.target.value; load(); }, 300); } } });
      var cl = R.select([{ value: '', label: t('common.all') }, { value: 'NONE', label: t('kw.none_cluster') }].concat(b.clusters.map(function (c) { return { value: c.cluster_id, label: c.cluster_id }; })), kwFilter.cluster_id, function (v) { kwFilter.cluster_id = v; load(); });
      var ty = R.select([{ value: '', label: t('common.all') }].concat(TYPE_OPTIONS()), kwFilter.type, function (v) { kwFilter.type = v; load(); });
      cl.style.width = 'auto'; ty.style.width = 'auto';
      root.appendChild(h('div', { class: 'toolbar' }, q, cl, ty, h('span', { class: 'spacer' }), h('button', { class: 'btn small', onclick: function () { keywordModal(null, load); } }, '+ ' + t('kw.add'))));
      root.appendChild(list);
      function load() {
        R.API('listKeywords', kwFilter).then(function (r) {
          clear(list);
          if (r.invalid && r.invalid.length) list.appendChild(h('div', { class: 'alert error' }, t('kw.invalid_rows') + ': ' + r.invalid.map(function (x) { return x.keyword_id; }).join(', ') + '. ' + t('kw.invalid_hint')));
          list.appendChild(h('p', { class: 'muted small' }, t('kw.count', { n: r.total })));
          if (!r.items.length) { list.appendChild(R.empty()); return; }
          var rows = r.items.slice(0, 400).map(function (k) {
            var typeCls = { core: 'project', contextual: 'info', context: '', anchor: 'warn', negative: 'err' }[k.type] || '';
            var anchor = k.type === 'anchor' ? h('span', { class: 'mono' }, k.anchor_group) : (k.anchor_required ? h('span', { class: 'mono small' }, '⟂ ' + k.anchor_group) : h('span', { class: 'muted' }, '—'));
            var act = h('input', { type: 'checkbox', checked: !!k.active, on: { change: function (e) { R.API('saveKeyword', { keyword_id: k.keyword_id, active: e.target.checked }).then(function () { R.toast(t('common.saved_ok'), 'ok'); }).catch(R.showErr); } } });
            return h('tr', null, h('td', null, h('span', { dir: 'auto' }, h('strong', null, k.term), k.synonyms && R.arr(k.synonyms).length ? h('div', { class: 'small muted', dir: 'auto' }, '↳ ' + R.arr(k.synonyms).join(' · ')) : null)),
              h('td', { class: 'mono small' }, k.cluster_id || h('span', { class: 'muted' }, '—')), h('td', null, R.chip(t('kw.type_' + k.type), typeCls, t('kw.type_hint_' + k.type))),
              h('td', { class: 'small' }, R.t('kw.mm_' + k.match_mode)), h('td', null, anchor), h('td', { class: 'num' }, k.weight), h('td', null, act),
              h('td', { class: 'small' }, k.query_enabled ? R.chip(k.query_group || '✓', 'info') : h('span', { class: 'muted' }, '—')),
              h('td', null, h('button', { class: 'btn ghost small', onclick: function () { keywordModal(k, load); } }, t('common.edit')), ' ', h('button', { class: 'btn ghost small', onclick: function () { R.confirm(t('common.confirm_delete')).then(function (ok) { if (ok) R.API('deleteKeyword', k.keyword_id).then(function () { R.toast(t('common.done'), 'ok'); load(); }).catch(R.showErr); }); } }, t('common.delete'))));
          });
          list.appendChild(h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, t('kw.term')), h('th', null, t('kw.cluster')), h('th', null, t('kw.type')), h('th', null, t('kw.match_mode')), h('th', null, t('kw.anchor_group')), h('th', null, t('kw.weight')), h('th', null, t('common.active')), h('th', null, t('kw.query_enabled')), h('th', null, t('common.actions')))), h('tbody', null, rows))));
          if (r.total > 400) list.appendChild(h('p', { class: 'small muted' }, t('common.results', { n: r.total }) + ' · ' + t('common.total') + ' 400'));
        }).catch(function (e) { clear(list).appendChild(R.state('error', R.errorMessage(e), load)); });
      }
      load();
    }
    function keywordModal(k, onSaved) {
      k = k || { type: 'core', match_mode: 'phrase', weight: 1, active: true, synonyms: [], cluster_id: (kwFilter.cluster_id.indexOf('C') === 0 ? kwFilter.cluster_id : ''), anchor_required: false, anchor_group: '', query_enabled: false, query_group: '' };
      var b = R.S.bootstrap;
      var term = R.input('text', k.term, { maxlength: 160, dir: 'auto' });
      var syn = h('textarea', { class: 'input', style: 'min-height:60px', dir: 'auto', placeholder: t('kw.synonyms_ph') }); syn.value = R.arr(k.synonyms).join('\n');
      var cluster = R.select([{ value: '', label: t('kw.none_cluster') }].concat(b.clusters.map(function (c) { return { value: c.cluster_id, label: c.cluster_id }; })), k.cluster_id || '');
      var type = R.select(TYPE_OPTIONS(), k.type);
      var hint = h('div', { class: 'small muted' }, t('kw.type_hint_' + type.value));
      type.addEventListener('change', function () { hint.textContent = t('kw.type_hint_' + type.value); });
      var mode = R.select(MODE_OPTIONS(), k.match_mode || 'phrase');
      var reqChk = h('input', { type: 'checkbox', checked: !!k.anchor_required });
      var groups = h('div', { class: 'row small' }, ANCHORS.map(function (g) { var c = h('input', { type: 'checkbox', checked: (k.anchor_group || '').split(',').indexOf(g) >= 0 }); c.dataset.g = g; return h('label', { class: 'chip' }, c, g); }));
      var free = R.input('text', (k.anchor_group || '').split(',').filter(function (g) { return ANCHORS.indexOf(g) < 0; }).join(','), { placeholder: 'OTHER_GROUP', class: 'input mono' });
      var weight = R.input('number', k.weight, { min: 0, max: 100, step: 0.1 });
      var act = h('input', { type: 'checkbox', checked: !!k.active });
      var qe = h('input', { type: 'checkbox', checked: !!k.query_enabled });
      var groupsSel = R.select([{ value: '', label: '—' }].concat((b.query_groups || []).map(function (g) { return { value: g.id, label: g.id + ' (' + g.terms + ')' }; })).concat((k.query_group && (b.query_groups || []).every(function (g) { return g.id !== k.query_group; }) ? [{ value: k.query_group, label: k.query_group }] : [])), k.query_group || '');
      var notes = R.input('text', k.notes || '', { maxlength: 300 });
      var m = R.modal({ title: k.keyword_id ? t('kw.edit') + ' · ' + k.keyword_id : t('kw.add'), body: h('div', { class: 'grid two' }),
        actions: [{ label: t('common.save'), cls: '', onclick: function () {
          var ag = []; groups.querySelectorAll('input:checked').forEach(function (c) { ag.push(c.dataset.g); }); if (free.value.trim()) ag.push(free.value.trim());
          var payload = { keyword_id: k.keyword_id || '', term: term.value.trim(), synonyms: syn.value.split(/[\n,]/).map(function (x) { return x.trim(); }).filter(Boolean), cluster_id: cluster.value, type: type.value, match_mode: mode.value, anchor_required: reqChk.checked, anchor_group: ag.join(','), weight: +weight.value, active: act.checked, query_enabled: qe.checked, query_group: groupsSel.value, notes: notes.value };
          if (!payload.term) { R.toast(t('err.VALIDATION'), 'err'); return; }
          R.API('saveKeyword', payload).then(function () { m.close(); R.toast(t('common.saved_ok'), 'ok'); onSaved(); }).catch(R.showErr);
        } }] });
      m.body.appendChild(h('div', { class: 'col' }, R.field(t('kw.term'), term), R.field(t('kw.synonyms'), syn), R.field(t('kw.cluster'), cluster), R.field(t('kw.type'), type), hint, R.field(t('kw.match_mode'), mode), R.field(t('kw.weight'), weight)));
      m.body.appendChild(h('div', { class: 'col' }, h('div', { class: 'field' }, h('label', null, t('kw.anchor_required')), h('label', { class: 'check' }, reqChk, t('kw.anchor_required'))), R.field(t('kw.anchor_group'), h('div', { class: 'col' }, groups, free)), R.field(t('kw.query_enabled'), h('label', { class: 'check' }, qe, t('kw.query_enabled'))), R.field(t('kw.query_group'), groupsSel), R.field(t('common.status'), h('label', { class: 'check' }, act, t('common.active'))), R.field(t('common.notes'), notes)));
    }
    function renderWeights(root) {
      loadOrFail(root, R.API('listSettings'), function (all) {
        var groups = { 'ranking': ['rank_weight_title', 'rank_weight_abstract', 'rank_weight_subjects', 'rank_saturation_title', 'rank_saturation_abstract', 'rank_saturation_subjects', 'rank_contextual_factor', 'rank_multi_cluster_bonus', 'rank_max_bonus', 'rank_max_relevance_title_only', 'rank_title_only', 'rank_tier_offset_adjacent', 'rank_tier_offset_exploratory', 'priority_weight_relevance', 'priority_weight_freshness', 'priority_weight_following', 'freshness_half_life_preprint', 'freshness_half_life_published', 'freshness_half_life_other', 'following_score_first_author', 'following_score_coauthor', 'following_score_venue', 'following_score_group', 'rescore_batch_size'] };
        var byKey = {}; all.forEach(function (s) { byKey[s.key] = s; });
        var labels = { rank_weight_title: 'weights.w_title', rank_weight_abstract: 'weights.w_abstract', rank_weight_subjects: 'weights.w_subjects', rank_saturation_title: 'weights.sat_title', rank_saturation_abstract: 'weights.sat_abstract', rank_saturation_subjects: 'weights.sat_subjects', rank_contextual_factor: 'weights.ctx_factor', rank_multi_cluster_bonus: 'weights.bonus', rank_max_bonus: 'weights.max_bonus', rank_max_relevance_title_only: 'weights.title_cap', rank_title_only: 'weights.title_mul', rank_tier_offset_adjacent: 'weights.tier_adjacent', rank_tier_offset_exploratory: 'weights.tier_exploratory', priority_weight_relevance: 'weights.pw_relevance', priority_weight_freshness: 'weights.pw_freshness', priority_weight_following: 'weights.pw_following', freshness_half_life_preprint: 'weights.half_preprint', freshness_half_life_published: 'weights.half_published', freshness_half_life_other: 'weights.half_other', following_score_first_author: 'weights.follow_first', following_score_coauthor: 'weights.follow_coauthor', following_score_venue: 'weights.follow_venue', following_score_group: 'weights.follow_group', rescore_batch_size: 'weights.rescore' };
        var inputs = {};
        var grid = h('div', { class: 'filters' });
        groups.ranking.forEach(function (k) {
          var s = byKey[k]; if (!s) return;
          var inp = R.input('number', s.value, { min: s.range ? s.range.min : 0, max: s.range ? s.range.max : 1000, step: s.range && s.range.step ? s.range.step : 1 }); inputs[k] = inp;
          grid.appendChild(R.field(t(labels[k] || k) + ' (' + t('set.default') + ' ' + s.def + ')', inp));
        });
        var rescoreBtn = h('button', { class: 'btn', onclick: function () { R.API('rescoreAll').then(function () { R.toast(t('weights.rescore_queued'), 'ok'); }).catch(R.showErr); } }, t('weights.rescore'));
        var qg = h('div', { class: 'row' }, (R.S.bootstrap.query_groups || []).map(function (g) { return R.chip(g.id + ' · ' + g.terms, 'info', g.label); }));
        var saveBtn = h('button', { class: 'btn', onclick: function () {
          var obj = {};
          Object.keys(inputs).forEach(function (k) { obj[k] = +inputs[k].value; });
          R.API('saveSettings', obj).then(function (r) {
            if (Object.keys(r.errors).length) R.toast(t('set.saved_partial', { n: r.saved.length, e: JSON.stringify(r.errors) }), 'warn'); else R.toast(t('set.saved', { n: r.saved.length }), 'ok');
          }).catch(R.showErr);
        } }, t('set.save'));
        root.appendChild(h('div', { class: 'card' }, h('h2', null, t('weights.title')), h('p', { class: 'small muted' }, t('weights.subtitle')), grid,
          h('div', { class: 'row', style: 'margin-top:12px' }, saveBtn, rescoreBtn, h('span', { class: 'small muted' }, t('weights.rescore_hint')))));
        root.appendChild(h('div', { class: 'card' }, h('h2', null, t('weights.groups')), h('p', { class: 'small muted' }, t('weights.groups_hint')), qg));
      });
    }

    // ------------------------------------------------------------ Following
    V.following = function (root) {
      clear(root); root.appendChild(head(t('fol.title'), t('fol.subtitle')));
      var list = h('div');
      root.appendChild(h('div', { class: 'toolbar' }, h('span', { class: 'small muted' }, t('fol.orcid_hint')), h('span', { class: 'spacer' }), h('button', { class: 'btn small', onclick: function () { followModal(null, load); } }, '+ ' + t('fol.add'))));
      root.appendChild(list);
      function load() {
        loadOrFail(list, R.API('listFollowing'), function (rows) {
          if (!rows.length) { list.appendChild(R.empty(t('fol.empty'))); return; }
          list.appendChild(h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, t('common.type')), h('th', null, t('fol.display_name')), h('th', null, t('fol.identifier')), h('th', null, t('kw.project')), h('th', null, t('common.status')), h('th', null, t('fol.aliases')), h('th', null, t('common.actions')))),
            h('tbody', null, rows.map(function (f) { return h('tr', null, h('td', null, t('fol.entity_' + f.entity_type)), h('td', null, f.display_name), h('td', { class: 'mono small' }, f.identifier), h('td', null, f.project_id || '—'), h('td', null, f.enabled ? R.chip(t('common.enabled'), 'ok') : R.chip(t('common.disabled'))), h('td', { class: 'small', dir: 'auto' }, R.arr(f.aliases).slice(0, 5).join(' · ')), h('td', null, h('button', { class: 'btn ghost small', onclick: function () { followModal(f, load); } }, t('common.edit')), ' ', h('button', { class: 'btn ghost small', onclick: function () { R.confirm(t('common.confirm_delete')).then(function (ok) { if (ok) R.API('deleteFollowing', f.follow_id).then(function () { load(); }).catch(R.showErr); }); } }, t('common.delete')))); })))));
        });
      }
      load();
    };
    function followModal(f, onSaved) {
      f = f || { entity_type: 'author', identifier: '', display_name: '', project_id: '', enabled: true, priority: 1, aliases: [], source_hint: 'manual' };
      var type = R.select(['author', 'journal', 'group'].map(function (x) { return { value: x, label: t('fol.entity_' + x) }; }), f.entity_type);
      var name = R.input('text', f.display_name, { maxlength: 160, dir: 'auto' });
      var ident = R.input('text', f.identifier, { maxlength: 200, placeholder: t('fol.identifier_ph'), class: 'input mono' });
      var proj = R.select([{ value: '', label: t('common.none') }].concat(R.S.bootstrap.projects.filter(function (p) { return p.active !== false; }).map(function (p) { return { value: p.project_id, label: p.project_id }; })), f.project_id || '');
      var en = h('input', { type: 'checkbox', checked: !!f.enabled });
      var pri = R.select([0, 1, 2, 3].map(function (n) { return { value: String(n), label: String(n) }; }), String(f.priority === undefined ? 1 : f.priority));
      var aliases = h('textarea', { class: 'input', style: 'min-height:60px', dir: 'auto', placeholder: t('fol.aliases_ph') }); aliases.value = R.arr(f.aliases).join('\n');
      var hint = R.input('text', f.source_hint || '', { maxlength: 120 });
      var m = R.modal({ title: f.follow_id ? t('common.edit') : t('fol.add'), body: h('div', { class: 'grid two' }), actions: [{ label: t('common.save'), onclick: function () {
        R.API('saveFollowing', { follow_id: f.follow_id || '', entity_type: type.value, identifier: ident.value.trim(), display_name: name.value.trim(), project_id: proj.value, enabled: en.checked, priority: +pri.value, aliases: aliases.value.split(/[\n,]/).map(function (x) { return x.trim(); }).filter(Boolean), source_hint: hint.value }).then(function () { m.close(); R.toast(t('common.saved_ok'), 'ok'); onSaved(); }).catch(R.showErr);
      } }] });
      m.body.appendChild(h('div', { class: 'col' }, R.field(t('common.type'), type), R.field(t('fol.display_name'), name), R.field(t('fol.identifier'), ident), R.field(t('kw.project'), proj)));
      m.body.appendChild(h('div', { class: 'col' }, R.field(t('fol.aliases'), aliases), h('div', { class: 'row' }, h('div', { class: 'grow' }, R.field(t('proj.priority'), pri)), h('label', { class: 'check', style: 'margin-top:22px' }, en, t('common.active'))), R.field(t('fol.source_hint'), hint)));
    }

    // ------------------------------------------------------------ Library
    var libTab = 'saved', libSel = {};
    V.library = function (root) {
      clear(root); root.appendChild(head(t('lib.title'), t('lib.subtitle')));
      var body = h('div');
      var bar = tabs([{ id: 'saved', label: t('lib.tab_saved') }, { id: 'reading', label: t('lib.tab_reading') }, { id: 'read', label: t('lib.tab_read') }, { id: 'unread', label: t('lib.tab_unread') }, { id: 'skipped', label: t('lib.tab_skipped') }], libTab, function (id) { libTab = id; libSel = {}; bar.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', [t('lib.tab_saved'), t('lib.tab_reading'), t('lib.tab_read'), t('lib.tab_unread'), t('lib.tab_skipped')][['saved', 'reading', 'read', 'unread', 'skipped'].indexOf(id)] === b.textContent); }); load(); });
      root.appendChild(bar);
      var exportBar = h('div', { class: 'toolbar' },
        h('button', { class: 'btn secondary small', onclick: function () { exportSel('exportMarkdown', '.md', 'text/markdown;charset=utf-8'); } }, t('lib.export_md')),
        h('button', { class: 'btn secondary small', onclick: function () { exportSel('exportBibtex', '.bib', 'application/x-bibtex;charset=utf-8'); } }, t('lib.export_bib')),
        h('span', { class: 'small muted', id: 'libSelCount' }));
      root.appendChild(exportBar); root.appendChild(body);
      once(root, 'rr-refresh', load);
      function exportSel(api, ext, mime) {
        var ids = Object.keys(libSel); if (!ids.length) { R.toast(t('lib.select'), 'warn'); return; }
        R.API(api, ids).then(function (r) { R.download(r.filename.replace(/\.(md|bib)$/, ext), r.content, mime); ids.forEach(function (id) { R.API('saveLibrary', id, { offline_status: 'exported' }); }); R.toast(t('lib.exported'), 'ok'); }).catch(R.showErr);
      }
      function load() {
        clear(body).appendChild(R.state('loading'));
        var f = { view: 'explorer', sort: 'first_seen_at', page: 1, page_size: 50 };
        if (libTab === 'saved') f.saved_only = true; else f.read_status = libTab;
        R.API('queryArticles', f).then(function (r) {
          clear(body);
          if (!r.items.length) { body.appendChild(R.empty(t('lib.empty'))); return; }
          body.appendChild(h('p', { class: 'muted small' }, t('common.results', { n: r.total })));
          r.items.forEach(function (it) {
            var cb = h('input', { type: 'checkbox', checked: !!libSel[it.article_id], on: { change: function (e) { if (e.target.checked) libSel[it.article_id] = true; else delete libSel[it.article_id]; var c = document.getElementById('libSelCount'); if (c) c.textContent = Object.keys(libSel).length ? t('lib.select') + ': ' + Object.keys(libSel).length : ''; } } });
            var warm = function () { R.prefetch('getArticle', it.article_id); }; // the detail is usually ready when the click lands
            var card = h('div', { class: 'article card' }, h('div', { class: 'row', style: 'align-items:flex-start' }, h('label', { class: 'check' }, cb), h('div', { class: 'grow' }, h('h3', { class: 'title' }, h('a', { href: '#/article/' + it.article_id, dir: 'auto', on: { pointerdown: warm, mouseover: warm, focus: warm } }, it.title)), h('div', { class: 'meta' }, h('span', { dir: 'auto' }, it.authors_display || ''), it.venue ? ' · ' + it.venue : '', ' · ' + R.fmtDate(it.published_at)), h('div', { class: 'badges' }, (it.scores || []).map(function (s) { return R.chip((it.scores.length > 1 ? s.project_id + ' ' : '') + R.score(s.relevance), s.is_eligible ? 'project' : ''); }), (it.scores || []).some(function (s) { return s.clusters.length; }) ? R.chip([].concat.apply([], it.scores.map(function (s) { return s.clusters; })).filter(function (c, i, arr) { return arr.indexOf(c) === i; }).join(' · '), 'info') : null))));
            body.appendChild(card);
          });
        }).catch(function (e) { clear(body).appendChild(R.state('error', R.errorMessage(e), load)); });
      }
      load();
    };

    // ------------------------------------------------------------ Sources
    V.sources = function (root) {
      clear(root); root.appendChild(head(t('src.title'), t('src.subtitle')));
      var body = h('div');
      root.appendChild(body);
      once(root, 'rr-refresh', load);
      function load() {
        loadOrFail(body, R.API('listSources'), function (d) {
          var secretsBox = h('div', { class: 'card' }, h('h2', null, t('src.secrets')), h('p', { class: 'small muted' }, t('src.secret_note')), h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fit,minmax(260px,1fr))' },
            [['rr.key.openalex', 'src.secret_openalex'], ['rr.key.s2', 'src.secret_s2'], ['rr.mailto.crossref', 'src.secret_crossref'], ['rr.email.unpaywall', 'src.secret_unpaywall']].map(function (sp) {
              var inp = R.input('text', '', { placeholder: d.secrets[sp[0]] ? '•••••••• (' + t('src.key_ok') + ')' : t('src.key_missing'), autocomplete: 'off' });
              return h('div', { class: 'col' }, R.field(t(sp[1]) + ' — ' + sp[0], inp), h('div', { class: 'row' }, h('button', { class: 'btn secondary small', onclick: function () { R.API('setSecret', sp[0], inp.value).then(function () { inp.value = ''; R.toast(t('common.saved_ok'), 'ok'); load(); }).catch(R.showErr); } }, t('src.secret_set')), h('button', { class: 'btn ghost small', onclick: function () { R.confirm(t('src.secret_clear') + '?').then(function (ok) { if (ok) R.API('setSecret', sp[0], '').then(function () { R.toast(t('common.done'), 'ok'); load(); }).catch(R.showErr); }); } }, t('src.secret_clear'))));
            })));
          var cards = d.items.map(function (s) {
            var toggle = h('input', { type: 'checkbox', checked: !!s.enabled, on: { change: function (e) { R.API('updateSource', s.source_id, { enabled: e.target.checked }).then(function () { R.toast(t('common.saved_ok'), 'ok'); load(); }).catch(R.showErr); } } });
            var checkBtn = h('button', { class: 'btn secondary small', onclick: function () { checkBtn.disabled = true; checkBtn.textContent = t('src.checking'); R.API('checkSource', s.source_id).then(function (r) { R.toast(s.source_id + ': ' + (r.ok ? t('src.health_ok') : t('src.health_error')) + ' — ' + r.detail + (r.ms ? ' (' + r.ms + ' ms)' : ''), r.ok ? 'ok' : 'err'); load(); }).catch(R.showErr); } }, t('src.check'));
            var caps = [s.capabilities.discover ? t('src.cap_discover') : null, s.capabilities.enrich ? t('src.cap_enrich') : null, s.capabilities.fulltext ? t('src.cap_fulltext') : null].filter(Boolean).join(' · ');
            return h('div', { class: 'card' + (s.enabled ? '' : ' excluded') },
              h('div', { class: 'row between' }, h('div', null, h('strong', null, s.name), h('div', { class: 'small muted' }, t('src.group_' + s.group) + ' · ' + s.adapter_label + ' · ' + caps)), h('label', { class: 'check' }, toggle, t('common.enabled'))),
              h('div', { class: 'status-line', style: 'margin-top:8px' }, R.healthChip(s.health), h('span', { class: 'small muted' }, s.health_detail || ''), s.requires_key ? R.chip(t('src.key_status') + ': ' + (s.key_status === 'ok' ? t('src.key_ok') : t('src.key_missing')), s.key_status === 'ok' ? 'ok' : 'warn') : null),
              h('div', { class: 'small muted', style: 'margin-top:6px' }, t('src.last_run') + ': ' + (s.last_run ? R.fmtDate(s.last_run, true) : '—') + ' · ' + t('src.last_success') + ': ' + (s.last_success ? R.fmtDate(s.last_success, true) : '—') + ' · ' + t('src.interval') + ': ' + s.interval_minutes),
              h('div', { class: 'row', style: 'margin-top:8px' }, checkBtn, h('button', { class: 'btn ghost small', onclick: function () { sourceModal(s, load); } }, t('src.config')), s.endpoint ? h('span', { class: 'mono small ellipsis', style: 'max-width:340px', dir: 'ltr', title: s.endpoint }, s.endpoint) : null));
          });
          body.appendChild(h('div', { class: 'grid', style: 'grid-template-columns:repeat(auto-fit,minmax(340px,1fr))' }, cards));
          body.appendChild(secretsBox);
          body.appendChild(h('p', { class: 'small muted' }, t('src.rss_hint')));
        });
      }
      load();
    };
    function sourceModal(s, onSaved) {
      var name = R.input('text', s.name, { maxlength: 120 });
      var endpoint = R.input('text', s.endpoint || '', { placeholder: 'https://…', class: 'input mono', dir: 'ltr' });
      var interval = R.input('number', s.interval_minutes, { min: 0, max: 10080, step: 10 });
      var cfg = s.config || {};
      var qg = h('div', { class: 'row small' }, (R.S.bootstrap.query_groups || []).map(function (g) { var c = h('input', { type: 'checkbox', checked: Array.isArray(cfg.query_groups) ? cfg.query_groups.indexOf(g.id) >= 0 : true }); c.dataset.id = g.id; return h('label', { class: 'chip' }, c, g.id); }));
      var limit = R.input('number', cfg.item_limit || 60, { min: 1, max: 500, step: 1 });
      var maxPages = R.input('number', cfg.max_pages || '', { min: 1, max: 10, step: 1, placeholder: t('set.default') });
      var m = R.modal({ title: s.source_id + ' — ' + t('src.config'), body: h('div', { class: 'grid two' }), actions: [{ label: t('common.save'), onclick: function () {
        var groups = []; qg.querySelectorAll('input:checked').forEach(function (c) { groups.push(c.dataset.id); });
        var all = (R.S.bootstrap.query_groups || []).length;
        var config = Object.assign({}, cfg, { query_groups: groups.length === all ? [] : groups, item_limit: +limit.value });
        if (maxPages.value) config.max_pages = +maxPages.value; else delete config.max_pages;
        R.API('updateSource', s.source_id, { name: name.value, endpoint: endpoint.value.trim(), interval_minutes: +interval.value, config: config }).then(function () { m.close(); R.toast(t('common.saved_ok'), 'ok'); onSaved(); }).catch(R.showErr);
      } }] });
      m.body.appendChild(h('div', { class: 'col' }, R.field(t('common.name'), name), s.adapter === 'rss' ? R.field(t('src.endpoint'), endpoint) : h('p', { class: 'small muted mono', dir: 'ltr' }, s.endpoint), R.field(t('src.interval'), interval), s.adapter === 'rss' ? R.field(t('src.item_limit'), limit) : null));
      m.body.appendChild(h('div', { class: 'col' }, h('div', { class: 'field' }, h('label', null, t('src.query_groups')), qg, h('div', { class: 'small muted' }, t('weights.groups_hint'))), s.capabilities && s.capabilities.discover ? R.field(t('src.max_pages'), maxPages, h('span', { class: 'small muted' }, t('src.max_pages_hint'))) : null));
    }

    // ------------------------------------------------------------ Monitor
    var monFilter = { severity: '', include_finished: false };
    V.monitor = function (root) {
      clear(root); root.appendChild(head(t('mon.title'), t('mon.subtitle')));
      var body = h('div');
      root.appendChild(body);
      once(root, 'rr-refresh', load);
      function load() {
        var logsPromise = R.API('listLogs', monFilter); // fetched in parallel with the monitor data
        loadOrFail(body, R.API('getMonitor', monFilter), function (d) {
          var sc = d.scheduler || {};
          var runBtn = h('button', { class: 'btn', onclick: function () { R.V.runNow(runBtn, body, function () { R.refreshBootstrap().then(load); }); } }, t('mon.run_now'));
          var rescoreBtn = h('button', { class: 'btn secondary small', onclick: function () { R.API('rescoreAll').then(function () { R.toast(t('weights.rescore_queued'), 'ok'); load(); }).catch(R.showErr); } }, t('mon.rescore'));
          var pauseBtn = h('button', { class: 'btn secondary small', onclick: function () { R.API(sc.paused ? 'resumeEngine' : 'pauseEngine').then(load).catch(R.showErr); } }, sc.paused ? t('mon.resume') : t('mon.pause'));
          body.appendChild(h('div', { class: 'grid two' },
            h('div', { class: 'card' }, h('h2', null, t('mon.engine_state')),
              h('div', { class: 'status-line' }, R.chip(sc.paused ? t('mon.paused') : (sc.active ? t('mon.trigger_active') : t('mon.no_trigger')), sc.paused ? 'warn' : (sc.active ? 'ok' : 'warn')), sc.continuation_pending ? R.chip(t('mon.continuation_pending'), 'info') : null, sc.schedule_enabled && sc.mode ? R.chip(sc.mode === 'interval' ? t('mon.mode_interval').replace('N', sc.interval_hours) : t('mon.mode_daily') + ' ' + (sc.daily_hours || []).join(',') + ' · ' + sc.timezone, '') : null),
              h('p', { class: 'small muted' }, t('mon.quota_note')), h('p', { class: 'small muted' }, t('mon.lease_note') + ' ' + t('mon.explain_retry')),
              h('div', { class: 'row', style: 'margin-top:8px' }, runBtn, pauseBtn, rescoreBtn),
              scheduleForm(sc, function () { R.refreshBootstrap().then(load); })),
            h('div', { class: 'card' }, h('h2', null, t('mon.sources')), d.sources.map(function (s) { return h('div', { class: 'stat' }, h('span', null, s.enabled ? '' : '○ ', s.name), R.healthChip(s.enabled ? s.health : 'disabled')); }))));
          // jobs
          var showFin = h('input', { type: 'checkbox', checked: monFilter.include_finished, on: { change: function (e) { monFilter.include_finished = e.target.checked; load(); } } });
          body.appendChild(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h2', { style: 'margin:0' }, t('mon.jobs')), h('div', { class: 'row small' }, Object.keys(d.jobs_summary).map(function (k) { return d.jobs_summary[k] ? R.chip(t('mon.job_status_' + k) + ' ' + d.jobs_summary[k], { manual_review: 'warn', failed: 'err', running: 'info', done: 'ok' }[k] || '') : null; }).filter(Boolean), h('label', { class: 'check small' }, showFin, t('mon.show_finished')))),
            d.jobs.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, t('mon.job_type')), h('th', null, t('common.status')), h('th', null, t('mon.attempts')), h('th', null, t('mon.next_attempt')), h('th', null, t('mon.last_error')), h('th', null, t('common.actions')))),
              h('tbody', null, d.jobs.map(function (j) { return h('tr', null, h('td', { class: 'mono small' }, j.job_type, h('div', { class: 'muted' }, j.target_id)), h('td', null, R.jobStatusChip(j.status)), h('td', { class: 'num' }, j.attempts + '/' + j.max_attempts), h('td', { class: 'small nowrap' }, j.next_attempt ? R.fmtDate(j.next_attempt, true) : '—'), h('td', { class: 'small' }, j.last_error || ''), h('td', { class: 'nowrap' }, ['failed', 'manual_review', 'retry_wait', 'queued'].indexOf(j.status) >= 0 ? h('button', { class: 'btn ghost small', onclick: function () { R.API('retryJob', j.job_id).then(load).catch(R.showErr); } }, t('mon.retry')) : null, ['manual_review', 'failed', 'retry_wait'].indexOf(j.status) >= 0 ? h('button', { class: 'btn ghost small', onclick: function () { R.API('dismissJob', j.job_id).then(load).catch(R.showErr); } }, t('mon.dismiss')) : null)); })))) : h('p', { class: 'muted small' }, t('mon.no_jobs'))));
          // runs
          body.appendChild(h('div', { class: 'card' }, h('h2', null, t('mon.runs')), d.runs.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, t('mon.started')), h('th', null, t('mon.trigger')), h('th', null, t('mon.outcome')), h('th', null, t('mon.duration')), h('th', null, t('mon.new')), h('th', null, t('mon.eligible')), h('th', null, t('mon.summary')))),
            h('tbody', null, d.runs.map(function (r) { return h('tr', null, h('td', { class: 'small nowrap' }, R.fmtDate(r.started_at, true)), h('td', { class: 'small' }, t('dash.trigger_' + r.trigger_type)), h('td', null, R.chip(R.outcomeLabel(r.outcome), r.outcome === 'success' ? 'ok' : (r.outcome === 'failed' || r.outcome === 'aborted' ? 'err' : 'warn'))), h('td', { class: 'num' }, r.duration_seconds || '' ), h('td', { class: 'num' }, r.new_count), h('td', { class: 'num' }, r.relevant_count), h('td', { class: 'small' }, r.summary)); })))) : h('p', { class: 'muted small' }, t('mon.no_runs'))));
          // logs
          loadLogs(logsPromise);
        });
      }
      function loadLogs(promise) {
        (promise || R.API('listLogs', monFilter)).then(function (r) {
          var sev = R.select([{ value: '', label: t('mon.all') }, 'error', 'warn', 'info'].map(function (x) { return typeof x === 'string' ? { value: x, label: x } : x; }), monFilter.severity, function (v) { monFilter.severity = v; body.removeChild(body.lastChild); loadLogs(); });
          body.appendChild(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h2', { style: 'margin:0' }, t('mon.logs')), h('div', { class: 'row small' }, h('span', { class: 'muted' }, t('common.total') + ': ' + r.total), sev)),
            r.items.length ? h('div', { class: 'log col', style: 'max-height:360px;overflow:auto;gap:2px' }, r.items.map(function (l) { return h('div', { class: 'row', style: 'gap:8px;justify-content:flex-start' }, h('span', { class: 'muted' }, R.fmtDate(l.timestamp, true)), R.chip(l.severity, { error: 'err', warn: 'warn', info: '' }[l.severity] || ''), h('span', { class: 'muted' }, l.event), l.source_id ? h('span', { class: 'muted' }, l.source_id) : null, h('span', { dir: 'auto' }, l.sanitized_message)); })) : h('p', { class: 'muted small' }, t('mon.no_logs'))));
        }).catch(R.showErr);
      }
      load();
    };
    function scheduleForm(sc, onDone) {
      var mode = R.select([{ value: 'interval', label: t('mon.mode_interval') }, { value: 'daily', label: t('mon.mode_daily') }], sc.mode || 'interval');
      var hours = R.select([1, 2, 3, 4, 6, 8, 12].map(function (n) { return { value: String(n), label: n + 'h' }; }), String(sc.interval_hours || 6));
      var daily = R.input('text', (sc.daily_hours || [8, 20]).join(','), { placeholder: '8,20', class: 'input mono' });
      var tz = R.input('text', sc.timezone || 'Asia/Tehran', { placeholder: 'Asia/Tehran', class: 'input mono' });
      var dailyWrap = h('div', { class: 'field' }, h('label', null, t('mon.daily_hours')), daily);
      function sync() { dailyWrap.style.display = mode.value === 'daily' ? '' : 'none'; hours.parentElement && (hours.parentElement.style.display = mode.value === 'interval' ? '' : 'none'); }
      mode.addEventListener('change', sync);
      var box = h('div', { class: 'col', style: 'margin-top:10px' }, h('h3', null, t('mon.schedule')),
        h('div', { class: 'filters' }, R.field(t('mon.schedule_mode'), mode), R.field(t('mon.interval_hours'), hours), dailyWrap, R.field(t('mon.timezone'), tz)),
        h('div', { class: 'row' }, h('button', { class: 'btn secondary small', onclick: function () { R.API('saveSchedule', { mode: mode.value, interval_hours: +hours.value, daily_hours: daily.value.split(',').map(function (x) { return +x.trim(); }).filter(function (n) { return !isNaN(n); }), timezone: tz.value.trim() }).then(function (s) { R.toast(t('common.saved_ok'), 'ok'); onDone(s); }).catch(R.showErr); } }, t('mon.create_trigger')),
          sc.active || sc.schedule_enabled ? h('button', { class: 'btn ghost small', onclick: function () { R.confirm(t('mon.remove_trigger') + '?').then(function (ok) { if (ok) R.API('removeSchedule').then(function () { R.toast(t('common.done'), 'ok'); onDone(); }).catch(R.showErr); }); } }, t('mon.remove_trigger')) : null,
          h('span', { class: 'small muted' }, sc.next_run ? t('mon.trigger_active') + ': ' + sc.next_run : t('mon.no_trigger'))));
      setTimeout(sync, 0);
      return box;
    }

    // ------------------------------------------------------------ Settings
    V.settings = function (root) {
      clear(root); root.appendChild(head(t('set.title'), t('set.subtitle')));
      var body = h('div');
      root.appendChild(body);
      once(root, 'rr-refresh', load);
      function load() {
        loadOrFail(body, Promise.all([R.API('listSettings'), R.API('setupStatus'), R.API('getBootstrap')]), function (res) {
          var all = res[0], status = res[1], boot = res[2];
          var inputs = {};
          var order = ['general', 'engine', 'discovery', 'fulltext', 'enrichment', 'maintenance'];
          order.forEach(function (cat) {
            var rows = all.filter(function (s) { return s.category === cat && s.editable; });
            if (!rows.length) return;
            var grid = h('div', { class: 'filters' });
            rows.forEach(function (s) {
              var inp;
              if (s.type === 'boolean') {
                inp = h('input', { type: 'checkbox', checked: !!s.value, on: { change: function (e) { inputs[s.key] = e.target.checked; } } }); inputs[s.key] = !!s.value;
                grid.appendChild(h('div', { class: 'field' }, h('label', { class: 'check' }, inp, ' ' + (s.desc || s.key)), h('span', { class: 'small muted' }, s.key + ' · ' + t('set.default') + ': ' + (s.def ? 'on' : 'off'))));
                return;
              }
              if (s.type === 'number') { inp = R.input('number', s.value, { min: s.range ? s.range.min : undefined, max: s.range ? s.range.max : undefined, step: s.range && s.range.step ? s.range.step : 1 }); inp.addEventListener('input', function () { inputs[s.key] = +inp.value; }); inputs[s.key] = s.value; }
              else if (s.type === 'json') { inp = R.input('text', JSON.stringify(s.value), { class: 'input mono', dir: 'ltr' }); inp.addEventListener('input', function () { inputs[s.key] = inp.value; }); inputs[s.key] = JSON.stringify(s.value); }
              else { inp = R.input('text', s.value, { class: 'input' + (s.key === 'machine_translation_target' ? ' mono' : '') }); inp.addEventListener('input', function () { inputs[s.key] = inp.value; }); inputs[s.key] = s.value; }
              grid.appendChild(R.field(s.desc || s.key, inp, h('span', { class: 'small muted' }, s.key + ' · ' + t('set.default') + ': ' + (s.def === '' ? '—' : s.def))));
            });
            var wrap = h('div', { class: 'card' }, h('h2', null, t('set.category_' + cat)), grid);
            if (cat === 'translation') wrap.appendChild(h('p', { class: 'small muted' }, t('set.mt_warning')));
            body.appendChild(wrap);
          });
          // system values
          var sysRows = all.filter(function (s) { return !s.editable || s.category === 'system'; }).concat([{ key: 'owner_email', value: boot.owner_configured ? '✓' : '—', def: '', desc: t('set.owner') }, { key: 'spreadsheet_id', value: status.spreadsheet_id || '—', def: '', desc: t('set.spreadsheet'), mono: 1 }]);
          var sysCard = h('div', { class: 'card' }, h('h2', null, t('set.category_system')));
          sysCard.appendChild(h('div', null, sysRows.map(function (s) {
            var val = s.value === null || s.value === undefined ? '' : (typeof s.value === 'object' ? JSON.stringify(s.value) : String(s.value));
            return h('div', { class: 'stat' }, h('span', { class: 'small' }, s.desc || s.key), h('span', { class: 'mono small' + (s.mono ? ' ltr' : ''), dir: 'auto' }, val));
          })));
          body.appendChild(sysCard);
          var saveBtn = h('button', { class: 'btn', onclick: function () {
            var obj = Object.assign({}, inputs);
            R.API('saveSettings', obj).then(function (r) { if (Object.keys(r.errors).length) R.toast(t('set.saved_partial', { n: r.saved.length, e: JSON.stringify(r.errors) }), 'warn'); else R.toast(t('set.saved', { n: r.saved.length }), 'ok'); }).catch(R.showErr);
          } }, t('set.save'));
          // maintenance: setup, backup, restore, export, audit
          var fileIn = R.input('file', null, { accept: '.json,application/json' });
          var modeSel = R.select([{ value: 'insert-missing', label: t('set.restore_insert') }, { value: 'upsert', label: t('set.restore_upsert') }], 'insert-missing');
          var csvSel = R.select(['Projects', 'Topic_Clusters', 'Keywords', 'Sources', 'Articles', 'Article_Projects', 'Article_Sources', 'Article_Versions', 'Fulltext_Status', 'Summaries', 'Analysis', 'Library', 'Following', 'Jobs', 'Runs', 'Logs', 'Settings'].map(function (x) { return { value: x, label: x }; }), 'Articles');
          var restoreMode = function () { return modeSel.value; };
          fileIn.addEventListener('change', function () {
            var f = fileIn.files && fileIn.files[0]; if (!f) return;
            var reader = new FileReader();
            reader.onload = function () { R.API('restoreBackup', String(reader.result), restoreMode()).then(function (r) { R.toast(t('set.restore_ok', { r: JSON.stringify(r) }), 'ok'); load(); }).catch(R.showErr); };
            reader.readAsText(f);
          });
          var maint = h('div', { class: 'card' }, h('h2', null, t('set.danger')),
            h('div', { class: 'col small muted' }, h('p', { style: 'margin:0' }, t('set.setup_hint')), h('p', { style: 'margin:0' }, t('set.backup_hint')), h('p', { style: 'margin:0' }, t('set.restore_hint'))),
            h('div', { class: 'row' },
              h('button', { class: 'btn secondary small', onclick: function () { R.API('runSetup', {}).then(function (r) { R.toast(t('set.setup_result', { r: r.ok ? t('common.done') : r.errors.join('; ') }), r.ok ? 'ok' : 'err'); load(); }).catch(R.showErr); } }, t('set.run_setup')),
              h('button', { class: 'btn secondary small', onclick: function () { R.confirm(t('set.restore_seed') + '?').then(function (ok) { if (ok) R.API('runSetup', { forceSeed: true }).then(function (r) { R.toast(t('set.setup_result', { r: r.ok ? t('common.done') : r.errors.join('; ') }), r.ok ? 'ok' : 'err'); load(); }).catch(R.showErr); }); } }, t('set.restore_seed')),
              h('button', { class: 'btn secondary small', onclick: function () { R.API('backupToDrive').then(function (r) { R.toast(t('common.saved_ok') + ': ' + r.name, 'ok'); }).catch(R.showErr); } }, t('set.backup_now')),
              h('div', { class: 'row' }, R.field(t('set.restore_file'), fileIn), R.field(t('set.restore_mode'), modeSel)),
              h('div', { class: 'row' }, h('button', { class: 'btn ghost small', onclick: function () { R.API('exportJson', []).then(function (r) { R.download(r.filename, r.content, 'application/json;charset=utf-8'); }).catch(R.showErr); } }, t('set.export_json')), R.field(t('set.csv_table'), csvSel), h('button', { class: 'btn ghost small', onclick: function () { R.API('exportCsv', csvSel.value).then(function (r) { R.download(r.filename, r.content, 'text/csv;charset=utf-8'); }).catch(R.showErr); } }, t('set.export_csv')), h('button', { class: 'btn ghost small', onclick: function () { R.API('auditSecurity').then(function (r) { R.toast(r.issues.length ? t('set.audit_issues', { w: r.issues.join(', ') }) : t('set.audit_ok'), r.issues.length ? 'err' : 'ok'); }).catch(R.showErr); } }, t('set.audit')))),
            saveBtn);
          body.appendChild(maint);
        });
      }
      load();
    };
  })();


// ==== ClientApp ====

  // Boot + hash router, the bottom tab bar (phones), the top-bar icons and pull-to-refresh.
  (function () {
    'use strict';
    var R = window.RR;
    var view = document.getElementById('view');
    var scrim = null;
    function closeDrawer() { document.body.classList.remove('drawer-open'); if (scrim) { scrim.remove(); scrim = null; } }
    function openDrawer() { document.body.classList.add('drawer-open'); scrim = R.h('div', { class: 'scrim', onclick: closeDrawer }); document.body.appendChild(scrim); }
    function setIcon(id, name) { var b = document.getElementById(id); if (!b) return; R.clear(b); b.appendChild(R.icon(name)); }
    function topbarIcons() { setIcon('menuBtn', 'menu'); setIcon('themeBtn', R.S.theme === 'dark' ? 'sun' : 'moon'); }
    function route() {
      // Remember where the previous page was left; a page re-opened from the cache renders at once and
      // comes back to that position (article → back → the same place in the feed).
      var target = location.hash || '#/dashboard';
      if (R.S.lastHash) scrollMemo(R.S.lastHash, window.scrollY || 0);
      R.parseHash();
      R.bump(view); // whatever the previous page still has in flight must not render into this one
      R.clear(view);
      closeDrawer();
      var name = R.S.route, p = R.S.params;
      R.renderNav(); R.renderTopbar(); topbarIcons();
      view.classList.remove('view-enter'); void view.offsetWidth; view.classList.add('view-enter'); // replay the entrance
      var render = { dashboard: function () { R.V.dashboard(view); }, graph: function () { R.V.graph(view); }, feed: function () { R.V.feed(view, false); }, explorer: function () { R.V.feed(view, true); },
        article: function () { if (p[0]) R.V.article(view, p[0]); else R.go('explorer'); }, projects: function () { R.V.projects(view); }, following: function () { R.V.following(view); },
        library: function () { R.V.library(view); }, sources: function () { R.V.sources(view); }, monitor: function () { R.V.monitor(view); }, settings: function () { R.V.settings(view); } };
      R.S.scrollTarget = memoGet(target); // consumed by the first render of this page (R.settleScroll)
      try { (render[name] || render.dashboard)(); } catch (e) { R.clear(view).appendChild(R.state('error', String(e && e.message || e))); }
      R.S.lastHash = target;
      if (R.S.scrollTarget === null || R.S.scrollTarget === undefined) window.scrollTo(0, 0);
      else setTimeout(R.settleScroll, 0); // a page that renders nothing asynchronous still lands at its position
    }
    var scrollMemoMap = {};
    function scrollMemo(hash, y) { delete scrollMemoMap[hash]; scrollMemoMap[hash] = y; var keys = Object.keys(scrollMemoMap); if (keys.length > 60) delete scrollMemoMap[keys[0]]; }
    function memoGet(hash) { return Object.prototype.hasOwnProperty.call(scrollMemoMap, hash) ? scrollMemoMap[hash] : null; }
    var TAB = { dashboard: ['nav.dashboard', 'dashboard'], graph: ['nav.graph', 'graph'], feed: ['nav.feed', 'feed'], explorer: ['nav.explorer', 'explorer'], library: ['nav.library', 'library'] };
    // Phones: the Reading section as tabs (Manage lives behind the top-bar menu button). The Feed tab
    // carries the unread count as soon as the dashboard has reported it.
    function renderBottom() {
      var old = document.querySelector('.nav-bottom');
      if (old) old.remove();
      var nav = R.h('nav', { class: 'nav-bottom', 'aria-label': R.t('nav.section.main') });
      R.BOTTOM.forEach(function (r) {
        var on = R.S.route === r, unread = (r === 'feed' && R.S.unread > 0) ? R.h('span', { class: 'badge num' }, R.S.unread > 99 ? '99+' : String(R.S.unread)) : null;
        nav.appendChild(R.h('a', { href: '#/' + r, class: on ? 'active' : '', onclick: closeDrawer, 'aria-current': on ? 'page' : null }, R.h('span', { class: 'icon' }, R.icon(TAB[r][1])), R.t(TAB[r][0]), unread));
      });
      document.body.appendChild(nav);
    }
    // Pull to refresh on touch screens: drag down at the very top of the page, release past the threshold.
    (function () {
      var startY = 0, pulling = false, dist = 0, el = null;
      function handle() { if (!el) { el = R.h('div', { class: 'ptr', id: 'ptr', role: 'status', 'aria-label': R.t('pwa.refresh') }, R.icon('refresh')); document.body.appendChild(el); } return el; }
      function atTop() { return (window.scrollY || document.documentElement.scrollTop || 0) <= 0; }
      document.addEventListener('touchstart', function (e) { pulling = !document.body.classList.contains('drawer-open') && atTop(); startY = pulling ? e.touches[0].clientY : 0; dist = 0; }, { passive: true });
      document.addEventListener('touchmove', function (e) {
        if (!pulling) return;
        dist = e.touches[0].clientY - startY;
        if (dist > 0 && !atTop()) { pulling = false; return; }
        if (dist > 8) { var h = handle(); h.style.transform = 'translateY(' + Math.min(dist - 8, 72) + 'px)'; h.classList.toggle('armed', dist > 78); }
      }, { passive: true });
      document.addEventListener('touchend', function () {
        if (!pulling) return;
        pulling = false;
        var armed = dist > 78, h = handle();
        dist = 0; h.classList.remove('armed');
        if (!armed) { h.style.transform = ''; return; }
        h.classList.add('loading');
        R.refreshBootstrap().then(function () { route(); }).catch(function (e) { R.showErr(e); }).then(function () { h.classList.remove('loading'); h.style.transform = ''; });
      });
    })();
    function boot() {
      var savedTheme = R.storeGet('rr_theme');
      var prefersDark = false;
      try { prefersDark = !!window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { prefersDark = false; }
      R.applyTheme(savedTheme === 'dark' ? 'dark' : (savedTheme === 'light' ? 'light' : (prefersDark ? 'dark' : 'light')), false);
      R.parseHash();
      document.getElementById('menuBtn').addEventListener('click', function () { document.body.classList.contains('drawer-open') ? closeDrawer() : openDrawer(); });
      document.getElementById('themeBtn').addEventListener('click', function () { R.applyTheme(R.S.theme === 'dark' ? 'light' : 'dark'); route(); });
      window.addEventListener('hashchange', route);
      // Internal links are routed in-page (see R.go): without this, <base target="_top"> in the Apps Script
      // iframe would send "#/route" clicks to the top window and the iframe would never see a hashchange.
      document.addEventListener('click', function (ev) {
        if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        var el = ev.target;
        while (el && el !== document && !(el.tagName === 'A' && el.getAttribute('href'))) el = el.parentNode;
        if (!el || el === document) return;
        var href = el.getAttribute('href');
        if (href.charAt(0) !== '#') return;
        ev.preventDefault();
        R.go(href);
      });
      var origRender = R.renderNav;
      R.renderNav = function () { origRender(); renderBottom(); };
      // Installable app: the first call waits for the Google sign-in (sign-in view) when no session is stored.
      var ready = window.RR.Pwa ? window.RR.Pwa.ready() : Promise.resolve();
      function afterBootstrap(b) {
        if (b && b.upgrade && b.upgrade.applied) R.toast(R.t('app.upgraded', { notes: (b.upgrade.notes || []).concat(b.upgrade.migrations.length ? ['schema v' + b.schema_version] : []).join(' · ') || R.t('app.upgraded_plain') }), 'ok', 9000);
      }
      function shape(b) { return JSON.stringify([b.page_size, (b.projects || []).map(function (p) { return p.project_id + ':' + (p.active !== false); }), (b.clusters || []).map(function (c) { return c.cluster_id; }), (b.sources || []).map(function (s) { return s.source_id; })]); }
      ready.then(function () {
        var cachedBoot = R.cached('getBootstrap');
        if (cachedBoot) { // seen before: the page shows at once while the server answers in the background
          R.S.bootstrap = cachedBoot; R.renderNav(); R.renderTopbar(); route();
          return R.fresh('getBootstrap').then(function (b) {
            var same = shape(b) === shape(cachedBoot);
            R.S.bootstrap = b; R.renderTopbar(); R.renderNav(); afterBootstrap(b);
            if (!same || (b.upgrade && b.upgrade.applied)) { R.cacheClear(); route(); } // projects, clusters or page size changed (another tab, an upgrade): redraw with the new shape
          }).catch(function (e) { if (window.RR.Pwa && window.RR.Pwa.signinVisible()) return; R.showErr(e); });
        }
        return R.refreshBootstrap().then(function (b) { afterBootstrap(b); route(); });
      }).catch(function (e) {
        if (window.RR.Pwa && window.RR.Pwa.signinVisible()) { renderBottom(); return; } // the sign-in view is showing; signing in reloads
        R.clear(view).appendChild(R.state('error', R.errorMessage(e), function () { location.reload(); }));
        renderBottom();
      });
    }
    // Unexpected client errors are reported visibly (with the message) instead of failing silently.
    window.addEventListener('error', function (ev) { try { console.error('[RR]', ev.message, ev.filename, ev.lineno); if (window.RR) window.RR.toast((window.RR.t('common.error') + ' — ' + (ev.message || 'script error')), 'err'); } catch (e) { /* ignore */ } });
    window.addEventListener('unhandledrejection', function (ev) { try { console.error('[RR] unhandled', ev.reason); if (window.RR) window.RR.toast(window.RR.errorMessage(ev.reason), 'err'); } catch (e) { /* ignore */ } });
    boot();
  })();
