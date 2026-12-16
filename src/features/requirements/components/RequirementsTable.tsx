import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";

import type {
    RequirementItem
} from "@/features/workflow/types/workflow.types";


interface Props {
    requirements: RequirementItem[];
}


export default function RequirementsTable({
    requirements
}: Props) {

    if (requirements.length === 0) {

        return (

            <p className="rounded-xl border border-dashed
                          p-10 text-center text-sm
                          text-muted-foreground">

                No requirements were extracted.

            </p>

        );

    }


    return (

        <div className="overflow-x-auto rounded-xl
                        border border-border bg-card">

            <Table>

                <TableHeader>

                    <TableRow>

                        <TableHead>ID</TableHead>

                        <TableHead>Requirement</TableHead>

                        <TableHead>Priority</TableHead>

                        <TableHead>Evidence</TableHead>

                        <TableHead>AI confidence</TableHead>

                    </TableRow>

                </TableHeader>


                <TableBody>

                    {requirements.map(requirement => (

                        <TableRow key={requirement.id}>

                            <TableCell className="font-mono
                                                  text-xs text-accent">

                                {requirement.id}

                            </TableCell>


                            <TableCell>

                                <p className="font-medium">

                                    {requirement.title}

                                </p>

                                <p className="mt-1 max-w-md
                                              whitespace-normal
                                              text-xs
                                              text-muted-foreground">

                                    {requirement.description}

                                </p>

                            </TableCell>


                            <TableCell>

                                <Badge variant="outline">

                                    {requirement.priority}

                                </Badge>

                            </TableCell>


                            <TableCell>

                                {requirement.evidenceReferences.length}

                            </TableCell>


                            <TableCell className="tabular-nums">

                                {Math.round(
                                    requirement.confidence * 100
                                )}%

                            </TableCell>

                        </TableRow>

                    ))}

                </TableBody>

            </Table>

        </div>

    );

}