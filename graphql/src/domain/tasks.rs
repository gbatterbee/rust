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
    pub assetId: i32,
    pub taskTypeId: i32,
    pub requiredBy: Date,
    pub completedOn: Option<Date>,
    pub progressStatus: ProgressType,
    pub cost: f32,
}
