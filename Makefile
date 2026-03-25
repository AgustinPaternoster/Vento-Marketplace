# ------------------------------------------------------------------------------
#  🎨 COLORS & SYMBOLS
# ------------------------------------------------------------------------------
BOLD    = \033[1m
RED     = \033[31m
GREEN   = \033[32m
YELLOW  = \033[33m
BLUE    = \033[34m
MAGENTA = \033[35m
CYAN    = \033[36m
RESET   = \033[0m

# Visual Icons
ICON_OK     = ✅
ICON_BUILD  = 🏗️
ICON_ROCKET = 🚀
ICON_TRASH  = 🗑️
ICON_STOP   = 🛑
ICON_LOGS   = 📋
ICON_DB     = 💾
ICON_RELOAD = 🔄

# ------------------------------------------------------------------------------
#  ⚙️ VARIABLES
# ------------------------------------------------------------------------------
NAME    = ft_transcendence
COMPOSE = docker-compose.yml
DOCKER  = docker compose

# ------------------------------------------------------------------------------
#  🚀 MAIN RULES
# ------------------------------------------------------------------------------

# Default rule: build and bring up
all: build up

# Visual Help Menu
help:
	@echo "$(BOLD)$(CYAN)--- $(NAME) Makefile Help ---$(RESET)"
	@echo "$(GREEN)make build$(RESET)   : Build images without starting"
	@echo "$(GREEN)make up$(RESET)      : Start the project in the background"
	@echo "$(GREEN)make test$(RESET)    : Run same checks as GitHub pipeline"
	@echo "$(YELLOW)make down$(RESET)    : Stop and remove containers"
	@echo "$(BLUE)make logs$(RESET)    : Display real-time logs"
	@echo "$(MAGENTA)make restart$(RESET) : Restart containers"
	@echo "$(RED)make clean$(RESET)   : Remove containers and networks"
	@echo "$(RED)make fclean$(RESET)  : Remove EVERYTHING (Images, Volumes, Cache)"
	@echo "$(MAGENTA)make re$(RESET)      : Total restart (Fclean + All)"
	@echo ""
	@echo "$(BOLD)$(YELLOW)🎯 PRO TIP FOR INDIVIDUAL SERVICES:$(RESET)"
	@echo "Add $(CYAN)c=service_name$(RESET) at the end of any command."
	@echo "Examples:"
	@echo "  $(CYAN)make build c=tr_chat$(RESET)    -> Build only the chat"
	@echo "  $(CYAN)make up c=tr_frontend$(RESET)   -> Start only the frontend"
	@echo "  $(CYAN)make restart c=tr_chat$(RESET)  -> Restart only the chat"
	@echo "  $(CYAN)make logs c=tr_postgres$(RESET) -> View logs for DB only"

# ------------------------------------------------------------------------------
#  🛠️ BUILD & RUN
# ------------------------------------------------------------------------------

build:
	@echo "\n$(BOLD)$(BLUE)$(ICON_BUILD)  Building Docker images...$(RESET)"
	@$(DOCKER) build $(c)
	@echo "$(GREEN)$(ICON_OK)  Build finished.$(RESET)"

up:
	@echo "\n$(BOLD)$(MAGENTA)$(ICON_ROCKET)  Starting services in the background...$(RESET)"
	@$(DOCKER) up -d --remove-orphans $(c)
	@echo "$(BOLD)$(GREEN)$(ICON_OK)  Project online! Access at: https://localhost:8443$(RESET)"

start:
	@echo "\n$(BOLD)$(GREEN)Starting existing containers...$(RESET)"
	@$(DOCKER) start $(c)

stop:
	@echo "\n$(BOLD)$(YELLOW)$(ICON_STOP)  Stopping services...$(RESET)"
	@$(DOCKER) stop $(c)

restart:
	@echo "\n$(BOLD)$(CYAN)$(ICON_RELOAD)  Restarting services...$(RESET)"
	@$(DOCKER) restart $(c)

down:
	@echo "\n$(BOLD)$(YELLOW)$(ICON_STOP)  Taking down containers and networks...$(RESET)"
	@$(DOCKER) down $(c)

# ------------------------------------------------------------------------------
#  👀 MONITORING & UTILS
# ------------------------------------------------------------------------------

logs:
	@echo "\n$(BOLD)$(BLUE)$(ICON_LOGS)  Showing logs (Ctrl+C to exit)...$(RESET)"
	@$(DOCKER) logs -f $(c)

ps:
	@echo "\n$(BOLD)$(CYAN)Container status:$(RESET)"
	@$(DOCKER) ps

test:
	@echo "\n$(BOLD)$(BLUE)Running GitHub pipeline checks locally...$(RESET)"
	@$(MAKE) test-filenames
	@$(MAKE) test-filesize
	@$(MAKE) test-code-style
	@$(MAKE) test-commits
	@echo "$(GREEN)$(ICON_OK) All pipeline checks passed.$(RESET)"

test-filenames:
	@echo "\n$(BOLD)Validating filenames (ls-lint)...$(RESET)"
	@npx --yes @ls-lint/ls-lint .

test-filesize:
	@echo "\n$(BOLD)Validating file sizes...$(RESET)"
	@./.github/scripts/check-file-size.sh

test-code-style:
	@echo "\n$(BOLD)Installing root dependencies (npm ci)...$(RESET)"
	@npm ci
	@echo "\n$(BOLD)Installing frontend dependencies (npm ci)...$(RESET)"
	@cd services/frontend && npm ci
	@echo "\n$(BOLD)Running ESLint on tracked root files...$(RESET)"
	@git ls-files '*.js' '*.mjs' '*.cjs' | xargs -r npx eslint
	@echo "\n$(BOLD)Running ESLint on tracked frontend files...$(RESET)"
	@cd services/frontend && git ls-files 'src/**/*.js' 'src/**/*.mjs' 'src/**/*.cjs' 'src/**/*.ts' 'src/**/*.tsx' | xargs -r npx eslint
	@echo "\n$(BOLD)Running frontend TypeScript check...$(RESET)"
	@cd services/frontend && npm run typecheck

test-commits:
	@echo "\n$(BOLD)Validating latest commit message (commitlint)...$(RESET)"
	@npm install --save-dev @commitlint/config-conventional @commitlint/cli
	@npx commitlint --from HEAD~1 --to HEAD --verbose

.PHONY: all help build up start stop restart down logs ps test test-filenames test-filesize test-code-style test-commits