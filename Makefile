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

# Iconos para hacerlo visual
ICON_OK     = ✅
ICON_BUILD  = 🏗️
ICON_ROCKET = 🚀
ICON_TRASH  = 🗑️
ICON_STOP   = 🛑
ICON_LOGS   = 📋
ICON_DB     = 💾

# ------------------------------------------------------------------------------
#  ⚙️ VARIABLES
# ------------------------------------------------------------------------------
NAME    = ft_transcendence
COMPOSE = docker-compose.yml
DOCKER  = docker compose

# ------------------------------------------------------------------------------
#  🚀 MAIN RULES
# ------------------------------------------------------------------------------

# Por defecto, construye y levanta
all: build up

# Ayuda visual
help:
	@echo "$(BOLD)$(CYAN)--- $(NAME) Makefile Help ---$(RESET)"
	@echo "$(GREEN)make build$(RESET)   : Construye las imágenes sin iniciar"
	@echo "$(GREEN)make up$(RESET)      : Levanta el proyecto en segundo plano"
	@echo "$(YELLOW)make down$(RESET)    : Detiene los contenedores"
	@echo "$(BLUE)make logs$(RESET)    : Muestra los logs en tiempo real"
	@echo "$(RED)make clean$(RESET)   : Borra contenedores y redes"
	@echo "$(RED)make fclean$(RESET)  : Borra TODO (Imágenes, Volúmenes, Cache)"
	@echo "$(MAGENTA)make re$(RESET)      : Reinicio total (Fclean + All)"

# ------------------------------------------------------------------------------
#  🛠️ BUILD & RUN
# ------------------------------------------------------------------------------

build:
	@echo "\n$(BOLD)$(BLUE)$(ICON_BUILD)  Construyendo imágenes Docker...$(RESET)"
	@$(DOCKER) build
	@echo "$(GREEN)$(ICON_OK)  Construcción finalizada.$(RESET)"

up:
	@echo "\n$(BOLD)$(MAGENTA)$(ICON_ROCKET)  Levantando servicios en segundo plano...$(RESET)"
	@$(DOCKER) up -d --remove-orphans
	@echo "$(BOLD)$(GREEN)$(ICON_OK)  ¡Proyecto online! Accede en: https://localhost$(RESET)"

start:
	@echo "\n$(BOLD)$(GREEN)Iniciando contenedores existentes...$(RESET)"
	@$(DOCKER) start

stop:
	@echo "\n$(BOLD)$(YELLOW)$(ICON_STOP)  Deteniendo servicios...$(RESET)"
	@$(DOCKER) stop

down:
	@echo "\n$(BOLD)$(YELLOW)$(ICON_STOP)  Bajando contenedores y redes...$(RESET)"
	@$(DOCKER) down

# ------------------------------------------------------------------------------
#  👀 MONITORING & UTILS
# ------------------------------------------------------------------------------

logs:
	@echo "\n$(BOLD)$(BLUE)$(ICON_LOGS)  Mostrando logs (Ctrl+C para salir)...$(RESET)"
	@$(DOCKER) logs -f

ps:
	@echo "\n$(BOLD)$(CYAN)Estado de los contenedores:$(RESET)"
	@$(DOCKER) ps

# ------------------------------------------------------------------------------
#  🧹 CLEANING (VITAL PARA 42)
# ------------------------------------------------------------------------------

clean: down
	@echo "\n$(BOLD)$(RED)$(ICON_TRASH)  Limpiando sistema (prune)...$(RESET)"
	@$(DOCKER) system prune -f
	@echo "$(GREEN)Limpieza básica completada.$(RESET)"

fclean: down
	@echo "\n$(BOLD)$(RED)$(ICON_TRASH)  EJECUTANDO LIMPIEZA PROFUNDA (FCLEAN)...$(RESET)"
	@echo "$(YELLOW)Eliminando contenedores, redes, imágenes y volúmenes de datos...$(RESET)"
	@$(DOCKER) down -v --rmi all --remove-orphans
	@echo "$(BOLD)$(GREEN)$(ICON_OK)  Entorno totalmente limpio (Como nuevo).$(RESET)"

re: fclean build up

.PHONY: all help build up start stop down logs ps clean fclean re