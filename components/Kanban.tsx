'use client';
import { faker } from '@faker-js/faker';
import type { DragEndEvent } from '@/components/ui/shadcn-io/kanban';
import {
    KanbanBoard,
    KanbanCard,
    KanbanCards,
    KanbanHeader,
    KanbanProvider,
} from '@/components/ui/shadcn-io/kanban';
import { useState } from 'react';
const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
const columns = [
    { id: faker.string.uuid(), name: 'Planned', color: '#6B7280' },
    { id: faker.string.uuid(), name: 'In Progress', color: '#F59E0B' },
    { id: faker.string.uuid(), name: 'Done', color: '#10B981' },
    { id: faker.string.uuid(), name: 'Backlog', color: '#10B981' },
];
const users = Array.from({ length: 4 })
    .fill(null)
    .map(() => ({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        image: faker.image.avatar(),
    }));
const exampleFeatures = Array.from({ length: 20 })
    .fill(null)
    .map(() => ({
        id: faker.string.uuid(),
        name: capitalize(faker.company.buzzPhrase()), // Required by KanbanItemProps
        title: capitalize(faker.company.buzzPhrase()), // Additional title property
        assignedUser: faker.helpers.arrayElement(users), // Assigned user
        startAt: faker.date.past({ years: 0.5, refDate: new Date() }),
        endAt: faker.date.future({ years: 0.5, refDate: new Date() }),
        column: faker.helpers.arrayElement(columns).id,
    }));
const Kanban = () => {
    const [features, setFeatures] = useState(exampleFeatures);
    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over) {
            return;
        }
        const status = columns.find(({ id }) => id === over.id);
        if (!status) {
            return;
        }
        setFeatures(
            features.map((feature) => {
                if (feature.id === active.id) {
                    return { ...feature, column: status.id };
                }
                return feature;
            })
        );
    };
    return (
        <KanbanProvider columns={columns} data={features} onDragEnd={handleDragEnd}>
            {(column) => (
                <KanbanBoard id={column.id} key={column.id}>
                    <KanbanHeader>{column.name}</KanbanHeader>
                    <KanbanCards id={column.id}>
                        {(feature) => (
                            <KanbanCard
                                column={column.name}
                                id={feature.id}
                                key={feature.id}
                                name={feature.name}
                                title={feature.title}
                                assignedUser={feature.assignedUser}
                                startAt={feature.startAt}
                                endAt={feature.endAt}
                            >
                                <div className="space-y-2">
                                    <h4 className="font-semibold text-sm">{feature.title as string}</h4>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <img
                                            src={(feature.assignedUser as any).image}
                                            alt={(feature.assignedUser as any).name}
                                            className="w-4 h-4 rounded-full"
                                        />
                                        <span>{(feature.assignedUser as any).name}</span>
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {(feature.startAt as Date).toLocaleDateString()} - {(feature.endAt as Date).toLocaleDateString()}
                                    </div>
                                </div>
                            </KanbanCard>
                        )}
                    </KanbanCards>
                </KanbanBoard>
            )}
        </KanbanProvider>
    );
};
export default Kanban;