from logging.config import fileConfig
from sqlalchemy import engine_from_config, pool
from alembic import context

# --- IMPORT YOUR MODELS HERE ---
from app.database import Base
# Importing models ensures they are registered with Base.metadata for autogenerate
from app.modules.student.models import Student, Subject 

# this is the Alembic Config object
config = context.config

# Interpret the config file for Python logging
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# --- SET TARGET METADATA ---
target_metadata = Base.metadata 

# --- POSTGRESQL CONNECTION SETTINGS ---
# We use the postgresql+psycopg2 driver to connect to your Docker container
POSTGRES_URL = "postgresql+psycopg2://myuser:mypassword@localhost:5432/student_db"
config.set_main_option("sqlalchemy.url", POSTGRES_URL)

def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()

def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    # engine_from_config reads the 'sqlalchemy.' prefixed settings
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection, 
            target_metadata=target_metadata,
            # 'render_as_batch' is removed here because Postgres supports direct ALTER commands
        )

        with context.begin_transaction():
            context.run_migrations()

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()