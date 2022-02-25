use sqlx::{Pool, Postgres};

use crate::dto::tasks::*;

pub struct TasksRepo<'a> {
    pool: &'a Pool<Postgres>,
}

impl<'a> TasksRepo<'a> {
    pub fn new(pool: &'a Pool<Postgres>) -> TasksRepo {
        TasksRepo { pool }
    }

    pub async fn all(&self, asset_id: i32) -> Vec<TaskData> {
        sqlx::query_as::<_, TaskData>(
            "SELECT id, completed_on, cost from tasks where asset_id = $1;",
        )
        .bind(asset_id)
        .fetch_all(self.pool)
        .await
        .unwrap()
    }

    pub async fn find(&self, id: i32) -> TaskData {
        sqlx::query_as::<_, TaskData>("SELECT id, completed_on, cost from tasks where id = $1;")
            .bind(id)
            .fetch_one(self.pool)
            .await
            .unwrap()
    }

    pub async fn task_items(&self, task_id: i32) -> Vec<TaskItemData> {
        sqlx::query_as::<_, TaskItemData>(
            "SELECT id, name, cost from task_items where task_id = $1;",
        )
        .bind(task_id)
        .fetch_all(self.pool)
        .await
        .unwrap()
    }
}
