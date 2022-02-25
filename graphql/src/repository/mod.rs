mod postgres;
use postgres::{assets::AssetsRepo, tasks::TasksRepo};
use sqlx::{Pool, Postgres};

pub struct Repository {
    pool: Pool<Postgres>,
}

impl Repository {
    pub fn new(pool: Pool<Postgres>) -> Repository {
        Repository { pool }
    }

    pub fn assets(&self) -> AssetsRepo {
        AssetsRepo::new(&self.pool)
    }

    pub fn tasks(&self) -> TasksRepo {
        TasksRepo::new(&self.pool)
    }
}
