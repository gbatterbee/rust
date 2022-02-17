use async_graphql::*;
use chrono::Date;
use sqlx::{Pool, Postgres};

pub enum ProgressType {
    pending,
    waitingQuotations,
    scheduled,
    done,
    cancelled,
}

#[derive(SimpleObject, sqlx::FromRow)]
pub struct Task {
    pub id: i32,
    pub asset_id: i32,
    pub task_type_id: i32,
    pub completed_on: Option<Date>,
    pub cost: Option<f32>,
}

#[derive(SimpleObject, sqlx::FromRow)]
pub struct TaskItem {
    pub id: i32,
    pub task_id: i32,
    pub name: String,
    pub cost: f32,
}
